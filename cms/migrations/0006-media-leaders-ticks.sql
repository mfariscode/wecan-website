-- Run once on the live database:
--   cd cms && npx wrangler d1 execute wecan-cms --remote --file=migrations/0006-media-leaders-ticks.sql
-- Media & PR "Leaders we work with" is now a tick list on the Media & PR page text (field "leaders") instead of one entry per leader.
-- Copies the leaders currently listed into that tick list. Old mediaLeaders rows are left in place (no longer read). Safe to re-run: skips if already set.
UPDATE items SET data = json_set(data, '$.leaders', (
  SELECT json_group_array(CAST(json_extract(m.data, '$.leader') AS TEXT))
  FROM (SELECT data FROM items WHERE collection = 'mediaLeaders' AND published = 1 AND json_extract(data, '$.leader') IS NOT NULL ORDER BY sort, id) m
))
WHERE collection = 'mediaPage' AND json_extract(data, '$.leaders') IS NULL;
