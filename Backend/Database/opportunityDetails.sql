-- SQLite
UPDATE opportunities
SET details = 'Help the City Food Bank sort donated food, check expiry dates and pack parcels for local households. Volunteers work together to organise stock and prepare parcels for collection.'
WHERE id IN (1, 4, 7);

UPDATE opportunities
SET details = 'Join Green Spaces Trust to pick up litter along park paths and around shared spaces. Wear sturdy shoes and bring clothing suitable for the weather.'
WHERE id IN (2, 5, 8);

UPDATE opportunities
SET details = 'Help children practise reading in one-to-one sessions at the local library. Listen as they read aloud, help with unfamiliar words and encourage them to talk about the story.'
WHERE id IN (3, 6, 9);