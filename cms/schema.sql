-- Shared content DB. Used by the We Can site, the CMS, and the second (projects) site.
DROP TABLE IF EXISTS projects;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS items;
DROP TABLE IF EXISTS sponsorships;
DROP TABLE IF EXISTS registrations;

-- Hierarchical. Root row id='projects' is the parent category all projects live under.
CREATE TABLE categories (
  id TEXT PRIMARY KEY,
  parent_id TEXT REFERENCES categories(id),
  name TEXT NOT NULL,
  sort INTEGER NOT NULL DEFAULT 0,
  published INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE projects (
  id TEXT PRIMARY KEY,
  category_id TEXT NOT NULL REFERENCES categories(id),
  name TEXT NOT NULL,
  place TEXT NOT NULL DEFAULT '',
  lead TEXT NOT NULL DEFAULT '',
  leader_id INTEGER, -- items.id of a 'leaders' record; when set it replaces the free-text lead
  text TEXT NOT NULL DEFAULT '',
  facts TEXT NOT NULL DEFAULT '[]',
  image TEXT NOT NULL DEFAULT '',
  featured_order INTEGER,
  sort INTEGER NOT NULL DEFAULT 0,
  published INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX projects_cat ON projects(category_id, sort);

-- Every other editable section: one row per entry, fields in JSON `data`.
CREATE TABLE items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  collection TEXT NOT NULL,
  data TEXT NOT NULL,
  sort INTEGER NOT NULL DEFAULT 0,
  published INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX items_coll ON items(collection, sort);

-- Gift campaign (JOYBOX): public submissions. Content for it lives in `items` (giftCategories, gifts, giftInstitutions, giftNeeds).

CREATE TABLE sponsorships (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  status TEXT NOT NULL DEFAULT 'new', -- new, contacted, confirmed, received, distributed, cancelled
  name TEXT NOT NULL,
  bio TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  anonymous INTEGER NOT NULL DEFAULT 0,
  institution_id INTEGER NOT NULL, -- items.id of a 'giftInstitutions' record
  institution_name TEXT NOT NULL,
  category_name TEXT NOT NULL DEFAULT '',
  district TEXT NOT NULL DEFAULT '',
  beneficiaries INTEGER,
  lines TEXT NOT NULL DEFAULT '[]', -- [{needId, giftId, gift, kind, qty}]
  notes TEXT NOT NULL DEFAULT '',
  ip_hash TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX sponsorships_inst ON sponsorships(institution_id, status);
CREATE INDEX sponsorships_ip ON sponsorships(ip_hash, created_at);

CREATE TABLE registrations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  status TEXT NOT NULL DEFAULT 'new', -- new, verified, rejected
  institution_name TEXT NOT NULL,
  category_name TEXT NOT NULL DEFAULT '',
  district TEXT NOT NULL DEFAULT '',
  address TEXT NOT NULL DEFAULT '',
  contact_person TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  beneficiaries INTEGER,
  needs TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  institution_ref INTEGER, -- items.id of the institution created from this sign-up
  ip_hash TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX registrations_ip ON registrations(ip_hash, created_at);
