-- Trigger to call edge function on new contact message
-- Note: This requires the edge function to be deployed and the URL to be correct.
-- In Supabase, it's often easier to set up the Webhook via the Dashboard UI (Database -> Webhooks).
-- However, we can also do it via SQL using a trigger if pg_net is enabled.

-- For now, we will create a function that can be used by a webhook or a trigger.
-- If the user wants to use a standard Supabase Webhook, they can point it to:
-- https://[project-ref].supabase.co/functions/v1/send-contact-email

-- Example of a trigger-based approach (if using Database Webhooks feature):
/*
CREATE TRIGGER on_contact_message_created
  AFTER INSERT ON public.contact_messages
  FOR EACH ROW
  EXECUTE FUNCTION supabase_functions.http_request(
    'https://jbfsttydbtcwecgjjllp.supabase.co/functions/v1/send-contact-email',
    'POST',
    '{"Content-type":"application/json", "Authorization":"Bearer YOUR_SERVICE_ROLE_KEY"}',
    '{}',
    '1000'
  );
*/

-- Since the URL and keys are project-specific, it's safer to guide the user 
-- to enable this in the Supabase Dashboard under Database -> Webhooks.
-- This keeps the code clean of hardcoded project URLs.

-- I will add a comment to the table to remind about this automation.
COMMENT ON TABLE public.contact_messages IS 'Messages from the website contact form. Automation: send-contact-email Edge Function.';
