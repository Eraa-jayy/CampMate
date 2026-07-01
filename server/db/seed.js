import db from "./connection.js";
import { setupDatabase } from "./setup.js";
import bcrypt from "bcryptjs";

setupDatabase();

// Clear existing data
const tables = [
  "community_likes", "user_trip_history", "saved_locations",
  "checklist_items", "checklist_templates", "community_explorers",
  "community_posts", "trip_gear", "trip_crew", "trip_days",
  "trips", "reviews", "campsites", "users",
];
for (const t of tables) {
  db.exec(`DELETE FROM ${t}`);
  db.exec(`DELETE FROM sqlite_sequence WHERE name='${t}'`);
}

// ─── Users ────────────────────────────────────────────────────────────
const password = bcrypt.hashSync("password123", 10);

const insertUser = db.prepare(`
  INSERT INTO users (name, email, password, avatar_initials, avatar_bg, level, title, total_trips, total_miles, saved_spots)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);
insertUser.run("Alex Rivera", "alex@campmate.com", password, "AR", "#4a6741", 12, "Level 12 Camper", 42, 1204, 18);

// ─── Campsites ────────────────────────────────────────────────────────
const insertCampsite = db.prepare(`
  INSERT INTO campsites (name, description, location, rating, review_count, price, image, tags, type, difficulty, distance, weather_location, weather_temp, weather_conditions, weather_wind, weather_humidity, facilities)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const c1Id = insertCampsite.run(
  "Pine Whisper Valley",
  "Secluded ridge camping with scenic views and easy access to hiking trails. Located in the heart of the Olympic National Park, this secluded spot offers direct access to the Whispering Creek and panoramic ridge views.",
  "Great Smoky Mountains",
  4.9, 124, 45,
  "https://images.unsplash.com/photo-1542202229-7d93c33f5d07?w=900&q=80",
  JSON.stringify(["FIRE PIT", "PET FRIENDLY"]),
  "Forest & River", "Moderate", "12 miles away",
  "Olympic National Park", 14, "Partly Cloudy", "12 km/h NW", "65%",
  JSON.stringify([
    { icon: "droplets", label: "Potable Water" },
    { icon: "users", label: "Clean Toilets" },
    { icon: "flame", label: "Fire Pits" },
    { icon: "wifi-off", label: "No Signal" },
  ])
).lastInsertRowid;

const c2Id = insertCampsite.run(
  "Sunset Dunes",
  "Beachfront campsite with golden sand and sunset views. Perfect for coastal camping enthusiasts.",
  "California Coast",
  4.7, 82, 62,
  "https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=600&q=80",
  JSON.stringify(["SHOWERS", "WIFI"]),
  "Beachfront", "Easy", "24 miles away",
  "California Coast", 22, "Clear Sky", "8 km/h SW", "45%",
  JSON.stringify([
    { icon: "droplets", label: "Showers" },
    { icon: "wifi", label: "WiFi" },
    { icon: "flame", label: "Fire Pits" },
    { icon: "users", label: "Flush Toilets" },
  ])
).lastInsertRowid;

const c3Id = insertCampsite.run(
  "Eagle Peak Ledge",
  "High-altitude extreme camping with 360-degree mountain views. For experienced adventurers only.",
  "Rocky Mountains",
  4.8, 56, 38,
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80",
  JSON.stringify(["PET FRIENDLY"]),
  "Mountain", "Extreme", "32 miles away",
  "Rocky Mountains", 7, "Windy", "25 km/h NE", "40%",
  JSON.stringify([
    { icon: "flame", label: "Fire Pits" },
    { icon: "wifi-off", label: "No Signal" },
  ])
).lastInsertRowid;

const c4Id = insertCampsite.run(
  "Redwood Sanctuary",
  "Ancient forest tranquility among towering redwoods. A peaceful retreat for nature lovers.",
  "California",
  4.7, 98, 55,
  "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80",
  JSON.stringify(["SHOWERS", "PET FRIENDLY"]),
  "Forest", "Easy", "18 miles away",
  "California Redwoods", 16, "Foggy", "6 km/h W", "80%",
  JSON.stringify([
    { icon: "droplets", label: "Potable Water" },
    { icon: "users", label: "Compost Toilets" },
    { icon: "flame", label: "Fire Pits" },
  ])
).lastInsertRowid;

// ─── Reviews ──────────────────────────────────────────────────────────
const insertReview = db.prepare(`
  INSERT INTO reviews (campsite_id, name, rating, comment, time, avatar, avatar_bg)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`);

insertReview.run(c1Id, "Marcus Thorne", 4,
  "Absolutely breathtaking. The morning mist over the creek is something I'll never forget. Highly recommend the ridge trail for sunset.",
  "2 days ago", "MT", "#92400e");
insertReview.run(c1Id, "Sarah J.", 5,
  "Well worth the hike. The facilities were clean and the location is very peaceful. Make sure to bring warm gear as it gets chilly at night.",
  "1 week ago", "SJ", "#9f1239");
insertReview.run(c2Id, "Mike Chen", 5,
  "Best beach camping I've ever experienced. The sunset views are unmatched. Clean facilities and friendly staff.",
  "3 days ago", "MC", "#1e3a1a");
insertReview.run(c3Id, "Emma Wilson", 4,
  "Challenging climb but the views from the peak are absolutely worth it. Not for beginners.",
  "1 week ago", "EW", "#7a5c3e");
insertReview.run(c4Id, "David Kim", 5,
  "Walking among these ancient giants is a humbling experience. Peaceful, clean, and well-maintained.",
  "5 days ago", "DK", "#2d5a4a");

// ─── Trips ────────────────────────────────────────────────────────────
const insertTrip = db.prepare(`
  INSERT INTO trips (user_id, title, description)
  VALUES (?, ?, ?)
`);
const t1Id = insertTrip.run(1, "Zion Narrows Adventure", "Backpacked through the legendary narrows.").lastInsertRowid;

const insertDay = db.prepare(`
  INSERT INTO trip_days (trip_id, day_number, title, time, description, img)
  VALUES (?, ?, ?, ?, ?, ?)
`);
insertDay.run(t1Id, 1, "Arrival & Basecamp Setup", "09:00 AM",
  "Check-in at Valley View campground and establish perimeter. Briefing on trail conditions.",
  "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=300&q=80");
insertDay.run(t1Id, 2, "Summit Trail Expedition", "06:00 AM",
  "Intense 12-mile loop with 3000ft elevation gain. Picnic at the South Rim Peak.", null);
insertDay.run(t1Id, 3, "Lakeside Recovery & Canoe", "10:30 AM",
  "Gentle morning by Mirror Lake. Rental canoes reserved for the afternoon.", null);

const insertCrew = db.prepare(`
  INSERT INTO trip_crew (trip_id, name, role, avatar, avatar_bg, confirmed)
  VALUES (?, ?, ?, ?, ?, ?)
`);
insertCrew.run(t1Id, "Marcus Chen", "Lead Navigator", "MC", "#4a6741", 1);
insertCrew.run(t1Id, "Sarah Woods", "Supply Manager", "SW", "#7a5c3e", 1);

const insertGear = db.prepare(`
  INSERT INTO trip_gear (trip_id, label, checked, tag, urgent, category)
  VALUES (?, ?, ?, ?, ?, ?)
`);
insertGear.run(t1Id, "All-season Tent", 0, "Shared", 0, "essentials");
insertGear.run(t1Id, "Sleeping Bags (4)", 1, null, 0, "essentials");
insertGear.run(t1Id, "Water Purification", 0, null, 1, "essentials");
insertGear.run(t1Id, "Freeze-dried Meals", 0, null, 0, "nutrition");
insertGear.run(t1Id, "High-calorie Snacks", 0, null, 0, "nutrition");

// ─── Trip History ─────────────────────────────────────────────────────
const insertHistory = db.prepare(`
  INSERT INTO user_trip_history (user_id, title, description, nights, month, img1, img2)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`);
insertHistory.run(1, "Zion Narrows Adventure",
  "Backpacked through the legendary narrows. High-water levels made for a challenging but unforgettable trek through the red rock canyons.",
  3, "OCT 2023",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80",
  "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=300&q=80");
insertHistory.run(1, "Olympic Coastal Hike",
  "Waking up to the sound of Pacific waves. The foggy mornings and driftwood fires were the highlight of the summer.",
  5, "AUG 2023",
  null, null);

// ─── Community Posts ──────────────────────────────────────────────────
const insertPost = db.prepare(`
  INSERT INTO community_posts (author, location, time, avatar, avatar_bg, title, body, likes, comments, img, badge, has_camera)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

insertPost.run("Arlo Bennett", "Zion National Park", "2h ago", "AB", "#4a6741",
  "Waking up above the clouds is worth every step of the hike.",
  "Spent the night at the West Rim Trail. The temperature dropped to 34 degrees but the view was absolutely worth the shivering. If you're planning this trip, bring extra wool socks!",
  1200, 48,
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=85",
  null, 0);

insertPost.run("Maya Sterling", "Blue Ridge Mountains", "5h ago", "MS", "#7a5c3e",
  null,
  "Finally mastered the art of pan-seared trout over an open flame. Secret ingredient? A little wild rosemary found near the stream.",
  425, 12,
  "https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=600&q=80",
  "Gear Talk", 0);

insertPost.run("Jamie Rivers", "Silver Falls State Park", "8h ago", "JR", "#3a6b7a",
  null,
  "Mist for miles. The hike was muddy but the payoff at the bottom of the falls was purely cinematic. Highly recommend the Trail of Ten Falls.",
  890, 31,
  "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80",
  null, 1);

insertPost.run("Oliver Zhang", "Moraine Lake, Canada", "1d ago", "OZ", "#2d5a4a",
  "Glacial serenity at 5:00 AM.",
  "Waking up this early was a challenge, but seeing the lake without a single ripple was meditative. The silence in the Canadian Rockies hits differently in the autumn.",
  2400, 102,
  null, null, 0);

// ─── Explorers ────────────────────────────────────────────────────────
const insertExplorer = db.prepare(`
  INSERT INTO community_explorers (name, handle, avatar, avatar_bg, img)
  VALUES (?, ?, ?, ?, ?)
`);
insertExplorer.run("Elena Woods", "@elena_hikes", "EW", "#4a6741",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80");
insertExplorer.run("Sam Peterson", "@trail_bound", "SP", "#5c4a7a",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80");
insertExplorer.run("Clara Finch", "@grand_peak", "CF", "#7a3a3a",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80");
insertExplorer.run("Marco Polo", "@marco_wild", "MP", "#3a5a7a",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80");

// ─── Checklist Templates ──────────────────────────────────────────────
const insertTemplate = db.prepare(`
  INSERT INTO checklist_templates (name, icon) VALUES (?, ?)
`);
const tEssentials = insertTemplate.run("Essentials", "shopping-bag").lastInsertRowid;
const tFood = insertTemplate.run("Food", "utensils").lastInsertRowid;
const tSafety = insertTemplate.run("Safety", "shield-plus").lastInsertRowid;
const tGear = insertTemplate.run("Gear", "wrench").lastInsertRowid;

const insertItem = db.prepare(`
  INSERT INTO checklist_items (template_id, label, checked) VALUES (?, ?, ?)
`);
insertItem.run(tEssentials, "Expedition Map", 1);
insertItem.run(tEssentials, "Valid ID & Permits", 0);
insertItem.run(tEssentials, "Cash / Credit Card", 1);
insertItem.run(tEssentials, "Smartphone + Powerbank", 1);
insertItem.run(tEssentials, "Multitool", 0);
insertItem.run(tEssentials, "Compass", 1);
insertItem.run(tFood, "Water (3L/Day)", 1);
insertItem.run(tFood, "Freeze-Dried Meals", 0);
insertItem.run(tFood, "Energy Bars", 0);
insertItem.run(tSafety, "First Aid Kit", 1);
insertItem.run(tSafety, "Emergency Whistle", 1);
insertItem.run(tGear, "4-Season Tent", 0);
insertItem.run(tGear, "Down Sleeping Bag", 0);
insertItem.run(tGear, "Camping Stove", 0);
insertItem.run(tGear, "Headlamp + Batteries", 0);

// ─── Saved Locations ──────────────────────────────────────────────────
const insertSaved = db.prepare(`
  INSERT INTO saved_locations (user_id, campsite_id) VALUES (?, ?)
`);
insertSaved.run(1, c1Id);
insertSaved.run(1, c2Id);

console.log("Database seeded successfully!");
