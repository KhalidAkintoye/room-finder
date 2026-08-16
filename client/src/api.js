export async function fetchRooms(building) {
  const params = building ? `?building=${encodeURIComponent(building)}` : "";
  const res = await fetch(`/api/rooms${params}`);
  if (!res.ok) throw new Error("Failed to load rooms");
  return res.json();
}

export async function fetchFreeRooms(building) {
  const params = building ? `?building=${encodeURIComponent(building)}` : "";
  const res = await fetch(`/api/rooms/free${params}`);
  if (!res.ok) throw new Error("Failed to load free rooms");
  return res.json();
}

export async function fetchRoomStatus(code) {
  const res = await fetch(`/api/rooms/${code}/status`);
  if (!res.ok) throw new Error("Failed to load room status");
  return res.json();
}
