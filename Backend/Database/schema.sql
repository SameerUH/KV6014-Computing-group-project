PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    -- Gives each row a unique ID
    email TEXT NOT NULL UNIQUE,
    -- Emails must not be left blank and must be unique
    password_hash TEXT NOT NULL,
    full_name TEXT NOT NULL,
    phone TEXT,
    bio TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE IF NOT EXISTS availability (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  -- Each availability row belongs to a user, deleting a user will delete their availability.
  availability_date TEXT NOT NULL,
  start_time TEXT NOT NULL,
  end_time TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS availability_days (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    availability_date TEXT NOT NULL,
    PRIMARY KEY (user_id, availability_date)
);


CREATE TABLE IF NOT EXISTS opportunities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  organisation TEXT NOT NULL,
  description TEXT,
  location TEXT,
  start_date TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  details TEXT
);

CREATE TABLE IF NOT EXISTS opportunity_signups (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    opportunity_id INTEGER NOT NULL REFERENCES opportunities(id) ON DELETE CASCADE,
    signed_up_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, opportunity_id)
);