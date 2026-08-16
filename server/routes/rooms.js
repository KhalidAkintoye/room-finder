const express = require("express");
const { db } = require("../db");

const router = express.Router();

const listRoomsStmt = db.prepare("SELECT * FROM rooms ORDER BY building, room_code");
const listRoomsByBuildingStmt = db.prepare(
  "SELECT * FROM rooms WHERE building = ? ORDER BY room_code"
);
const findRoomStmt = db.prepare("SELECT * FROM rooms WHERE room_code = ?");
const bookingsForDayStmt = db.prepare(
  "SELECT * FROM bookings WHERE room_id = ? AND day_of_week = ? ORDER BY start_time"
);

function timeToMinutes(t) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

function getStatus(roomId, now = new Date()) {
  const dayOfWeek = (now.getDay() + 6) % 7; // JS: 0=Sun -> convert to 0=Mon
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const todaysBookings = bookingsForDayStmt.all(roomId, dayOfWeek);

  const current = todaysBookings.find(
    (b) =>
      timeToMinutes(b.start_time) <= nowMinutes &&
      nowMinutes < timeToMinutes(b.end_time)
  );

  if (current) {
    return {
      free: false,
      until: current.end_time,
      module_code: current.module_code,
      next_booking: null,
    };
  }

  const next = todaysBookings.find((b) => timeToMinutes(b.start_time) > nowMinutes);

  return {
    free: true,
    until: next ? next.start_time : null,
    module_code: null,
    next_booking: next
      ? { module_code: next.module_code, start_time: next.start_time, end_time: next.end_time }
      : null,
  };
}

router.get("/", (req, res) => {
  const rooms = req.query.building
    ? listRoomsByBuildingStmt.all(req.query.building)
    : listRoomsStmt.all();
  res.json(rooms.map((room) => ({ ...room, ...getStatus(room.id) })));
});

router.get("/free", (req, res) => {
  const rooms = req.query.building
    ? listRoomsByBuildingStmt.all(req.query.building)
    : listRoomsStmt.all();

  const now = req.query.time ? new Date(req.query.time) : new Date();

  const free = rooms
    .map((room) => ({ room, status: getStatus(room.id, now) }))
    .filter(({ status }) => status.free)
    .map(({ room, status }) => ({ ...room, ...status }));

  res.json(free);
});

router.get("/:code/status", (req, res) => {
  const room = findRoomStmt.get(req.params.code);
  if (!room) return res.status(404).json({ error: "Room not found." });
  res.json({ ...room, ...getStatus(room.id) });
});

router.get("/:code/schedule", (req, res) => {
  const room = findRoomStmt.get(req.params.code);
  if (!room) return res.status(404).json({ error: "Room not found." });

  const dayOfWeek =
    req.query.day !== undefined ? Number(req.query.day) : (new Date().getDay() + 6) % 7;

  res.json({
    room_code: room.room_code,
    day_of_week: dayOfWeek,
    bookings: bookingsForDayStmt.all(room.id, dayOfWeek),
  });
});

module.exports = router;
