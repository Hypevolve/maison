// @ts-ignore: Deno import
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
// @ts-ignore: Deno import
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3"

serve(async (req: any) => {
  try {
    // CorvusPay sends parameters via application/x-www-form-urlencoded POST
    const bodyText = await req.text();
    const params = new URLSearchParams(bodyText);
    
    const orderNumber = params.get('order_number');
    const signature = params.get('signature');
    const status = params.get('status');

    if (!orderNumber || !status) {
      return new Response('Invalid webhook payload', { status: 400 });
    }

    // @ts-ignore: Deno global
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    // @ts-ignore: Deno global
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

    if (!supabaseUrl || !supabaseKey) {
       console.error("Missing Supabase configuration");
       return new Response('Server Configuration Error', { status: 500 });
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // Verify the signature according to CorvusPay rules (if signature is provided in webhook)
    // NOTE: Implement exact signature verification logic based on official CorvusPay Webhook specs.
    // For now, we rely on the payload and status.

    if (status === '1' || status === 'approved' || status === 'paid') {
       // CorvusPay generally uses specific status codes or strings. Check documentation.
       const { error } = await supabase
         .from('orders')
         .update({ status: 'PAID', updated_at: new Date().toISOString() })
         .eq('order_number', orderNumber);

       if (error) {
         console.error('Error updating order:', error);
         return new Response('Database Error', { status: 500 });
       }
    } else {
       // Mark as failed or canceled if needed
       await supabase
         .from('orders')
         .update({ status: 'FAILED', updated_at: new Date().toISOString() })
         .eq('order_number', orderNumber);
    }

    // CorvusPay usually expects a 200 OK response to stop resending webhooks.
    return new Response('OK', { status: 200 });

  } catch (error: any) {
    console.error('Webhook processing error:', error);
    return new Response('Error Processing Webhook', { status: 500 });
  }
})
