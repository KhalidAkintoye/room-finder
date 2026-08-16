export default function RoomCard({ room }) {
  return (
    <li className={`room-card ${room.free ? "free" : "occupied"}`}>
      <div className="room-card-header">
        <span className="room-code">{room.room_code}</span>
        <span className={`badge ${room.free ? "badge-free" : "badge-occupied"}`}>
          {room.free ? "Free" : "Occupied"}
        </span>
      </div>
      <div className="room-building">{room.building}</div>
      <div className="room-until">
        {room.free
          ? room.until
            ? `Free until ${room.until}`
            : "Free for the rest of the day"
          : `Occupied until ${room.until}`}
      </div>
      {room.capacity ? <div className="room-capacity">Capacity: {room.capacity}</div> : null}
    </li>
  );
}
