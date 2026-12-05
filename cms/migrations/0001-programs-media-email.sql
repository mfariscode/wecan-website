-- Run once on an existing database (do NOT re-run schema.sql/seed.sql, they drop data):
--   cd cms && npx wrangler d1 execute wecan-cms --remote --file=migrations/0001-programs-media-email.sql
-- Programs, leader photos and focus-area project links need no schema change (all live in `items`).

-- Public email
UPDATE items SET data = json_set(data, '$.email', 'info@wecanindia.com') WHERE collection = 'contact';

-- Media & PR page text becomes editable
INSERT INTO items (collection,data,sort)
SELECT 'mediaPage', '{"eyebrow":"Media management & public relations","title":"Strategic communication for leaders and local bodies","lead":"We have built the public image of MLAs and local self-government bodies across Kerala, from daily media relations to high-impact election campaigns. Our work connects leaders with the people they serve.","clientsTitle":"Key projects and clients","campaignTitle":"Election campaigning & candidate profiling","campaignText":"Extensive video campaigns and candidate profiles for LSGD elections across Kerala."}', 1
WHERE NOT EXISTS (SELECT 1 FROM items WHERE collection = 'mediaPage');
