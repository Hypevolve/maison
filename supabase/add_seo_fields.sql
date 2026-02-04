-- Add SEO fields to the content table
ALTER TABLE content 
ADD COLUMN IF NOT EXISTS meta_title TEXT,
ADD COLUMN IF NOT EXISTS meta_description TEXT,
ADD COLUMN IF NOT EXISTS keywords TEXT;

-- Verify the columns were added (Optional comment, not executable in all SQL environments roughly)
-- SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'content';
