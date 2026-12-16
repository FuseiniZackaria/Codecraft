-- Content fixes for the live site (December 2026).
-- Run once in the Supabase SQL editor. Each statement changes one row by id.
-- You can make the same edits by hand in /admin instead.

-- Testimonials: fix the quote and capitalise the name.
update testimonials
set message = 'The site is really clean and I like the colour blending as well',
    name    = 'Gabriel Boye',
    role    = 'UG IT President'
where id = '5580f231-2a0c-4eb4-addc-1d57144c52f2';

-- Digital products: "Your Business on Autopilot" description ended in a
-- cut-off "· Upd" (the admin form limits descriptions to 160 characters).
update digital_products
set description = 'A plain-English guide to AI automation for Ghanaian business owners, by Fuseini Zackaria (Zackman), AI software engineer and founder of CodeCraft GH.'
where id = 'df602ff3-0b78-4aa1-a534-ca212a1b33d9';
