// @ts-ignore: Deno import
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
// @ts-ignore: Deno import
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

// @ts-ignore: Deno type
serve(async (req: any) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { corvusParams, items, customerInfo, totalAmount } = await req.json();
    // @ts-ignore: Deno global
    const storeId = Deno.env.get('CORVUS_STORE_ID');
    // @ts-ignore: Deno global
    const secretKey = Deno.env.get('CORVUS_SECRET_KEY');

    if (!storeId || !secretKey) {
      throw new Error('CorvusPay credentials not configured');
    }

    // CorvusPay signature calculation rule:
    // 1. Collect all parameters that will be sent in the POST request (including store_id).
    // 2. Sort the parameters alphabetically by their names (keys).
    // 3. Concatenate the sorted values without any separators.
    // 4. Calculate HMAC-SHA256 of the concatenated string using the secret_key.
    // 5. Hex encode the resulting hash.

    // @ts-ignore: Deno global
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    // @ts-ignore: Deno global
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

    if (supabaseUrl && supabaseKey) {
      const supabase = createClient(supabaseUrl, supabaseKey);
      
      // Upsert order in case it was already created by a previous attempt
      const { data: order, error: orderError } = await supabase.from('orders').upsert({
        order_number: corvusParams.order_number,
        total_amount: totalAmount,
        currency: corvusParams.currency,
        customer_info: customerInfo,
        status: 'PENDING'
      }, { onConflict: 'order_number' }).select().single();

      if (!orderError && order && items && items.length > 0) {
        // Delete old items if re-attempting
        await supabase.from('order_items').delete().eq('order_id', order.id);
        
        const orderItems = items.map((item: any) => ({
          order_id: order.id,
          product_name: item.name,
          quantity: item.quantity,
          price: item.price
        }));
        await supabase.from('order_items').insert(orderItems);
      }
    }

    // Add store_id to the payload because it's required for signature calculation
    const allParams: Record<string, string> = {
      ...corvusParams,
      store_id: storeId,
    };

    // Sort keys alphabetically
    const sortedKeys = Object.keys(allParams).sort();

    // Concatenate values
    let dataString = '';
    for (const key of sortedKeys) {
      // Ensure we treat values as strings
      if (allParams[key] !== undefined && allParams[key] !== null) {
        dataString += String(allParams[key]);
      }
    }

    // Calculate HMAC-SHA256
    const encoder = new TextEncoder();
    const keyData = encoder.encode(secretKey);
    const messageData = encoder.encode(dataString);

    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      keyData,
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );

    const signatureBuffer = await crypto.subtle.sign('HMAC', cryptoKey, messageData);
    
    // Hex encode
    const hashArray = Array.from(new Uint8Array(signatureBuffer));
    const signature = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    return new Response(
      JSON.stringify({
        storeId,
        signature,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    )
  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    )
  }
})
