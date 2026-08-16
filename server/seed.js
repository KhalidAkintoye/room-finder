const fs = require("fs");
const path = require("path");
const { db } = require("./db");

function parseCsv(filePath) {
  const lines = fs.readFileSync(filePath, "utf-8").trim().split("\n");
  const headers = lines[0].split(",");
  return lines.slice(1).map((line) => {
    const values = line.split(",");
    return Object.fromEntries(headers.map((h, i) => [h, values[i]]));
  });
}

const rooms = parseCsv(path.join(__dirname, "data", "rooms.csv"));
const bookings = parseCsv(path.join(__dirname, "data", "bookings.csv"));

db.exec("DELETE FROM bookings; DELETE FROM rooms;");

const insertRoom = db.prepare(
  "INSERT INTO rooms (room_code, building, capacity) VALUES (?, ?, ?)"
);
const findRoomId = db.prepare("SELECT id FROM rooms WHERE room_code = ?");
const insertBooking = db.prepare(
  "INSERT INTO bookings (room_id, module_code, day_of_week, start_time, end_time) VALUES (?, ?, ?, ?, ?)"
);

const seedAll = db.transaction(() => {
  for (const r of rooms) {
    insertRoom.run(r.room_code, r.building, Number(r.capacity));
  }
  for (const b of bookings) {
    const room = findRoomId.get(b.room_code);
    if (!room) {
      console.warn(`Skipping booking for unknown room ${b.room_code}`);
      continue;
    }
    insertBooking.run(
      room.id,
      b.module_code,
      Number(b.day_of_week),
      b.start_time,
      b.end_time
    );
  }
});

seedAll();

console.log(`Seeded ${rooms.length} rooms and ${bookings.length} bookings.`);
