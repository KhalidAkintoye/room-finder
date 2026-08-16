import RoomCard from "./RoomCard.jsx";

export default function RoomList({ rooms }) {
  if (rooms.length === 0) {
    return <p className="empty-state">No rooms match your filters.</p>;
  }

  return (
    <ul className="room-list">
      {rooms.map((room) => (
        <RoomCard key={room.room_code} room={room} />
      ))}
    </ul>
  );
}
