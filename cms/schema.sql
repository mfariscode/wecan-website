-- Shared content DB. Used by the We Can site, the CMS, and the second (projects) site.
DROP TABLE IF EXISTS projects;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS items;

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
