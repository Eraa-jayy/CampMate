import db from "./connection.js";

export function setupDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      avatar TEXT,
      avatar_initials TEXT,
      avatar_bg TEXT,
      level INTEGER DEFAULT 1,
      title TEXT DEFAULT 'Camper',
      total_trips INTEGER DEFAULT 0,
      total_miles REAL DEFAULT 0,
      saved_spots INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS campsites (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      location TEXT,
      rating REAL DEFAULT 0,
      review_count INTEGER DEFAULT 0,
      price INTEGER,
      image TEXT,
      tags TEXT,
      type TEXT,
      difficulty TEXT DEFAULT 'Moderate',
      distance TEXT,
      weather_location TEXT,
      weather_temp INTEGER DEFAULT 14,
      weather_conditions TEXT DEFAULT 'Partly Cloudy',
      weather_wind TEXT DEFAULT '12 km/h NW',
      weather_humidity TEXT DEFAULT '65%',
      facilities TEXT
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      campsite_id INTEGER NOT NULL,
      user_id INTEGER,
      name TEXT NOT NULL,
      rating INTEGER NOT NULL,
      comment TEXT,
      time TEXT,
      avatar TEXT,
      avatar_bg TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (campsite_id) REFERENCES campsites(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS trips (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      title TEXT NOT NULL,
      description TEXT,
      start_date TEXT,
      end_date TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS trip_days (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      trip_id INTEGER NOT NULL,
      day_number INTEGER,
      title TEXT,
      time TEXT,
      description TEXT,
      img TEXT,
      FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS trip_crew (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      trip_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      role TEXT,
      avatar TEXT,
      avatar_bg TEXT,
      confirmed INTEGER DEFAULT 0,
      FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS trip_gear (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      trip_id INTEGER NOT NULL,
      label TEXT NOT NULL,
      checked INTEGER DEFAULT 0,
      tag TEXT,
      urgent INTEGER DEFAULT 0,
      category TEXT DEFAULT 'essentials',
      FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS community_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      author TEXT NOT NULL,
      location TEXT,
      time TEXT,
      avatar TEXT,
      avatar_bg TEXT,
      title TEXT,
      body TEXT,
      likes INTEGER DEFAULT 0,
      comments INTEGER DEFAULT 0,
      img TEXT,
      badge TEXT,
      has_camera INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS community_explorers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      handle TEXT,
      avatar TEXT,
      avatar_bg TEXT,
      img TEXT
    );

    CREATE TABLE IF NOT EXISTS checklist_templates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      icon TEXT
    );

    CREATE TABLE IF NOT EXISTS checklist_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      template_id INTEGER NOT NULL,
      label TEXT NOT NULL,
      checked INTEGER DEFAULT 0,
      FOREIGN KEY (template_id) REFERENCES checklist_templates(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS saved_locations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      campsite_id INTEGER NOT NULL,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (campsite_id) REFERENCES campsites(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS user_trip_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      nights INTEGER,
      month TEXT,
      img1 TEXT,
      img2 TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS community_likes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      post_id INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (post_id) REFERENCES community_posts(id) ON DELETE CASCADE
    );
  `);
}
