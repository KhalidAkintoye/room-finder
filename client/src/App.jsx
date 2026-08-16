import { useEffect, useMemo, useState } from "react";
import { fetchRooms } from "./api.js";
import RoomList from "./components/RoomList.jsx";
import BuildingFilter from "./components/BuildingFilter.jsx";

export default function App() {
  const [rooms, setRooms] = useState([]);
  const [building, setBuilding] = useState("");
  const [freeOnly, setFreeOnly] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  async function load() {
    try {
      const data = await fetchRooms(building || undefined);
      setRooms(data);
      setError(null);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    load();
    const interval = setInterval(load, 60_000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [building]);

  const buildings = useMemo(
    () => [...new Set(rooms.map((r) => r.building))].sort(),
    [rooms]
  );

  const visibleRooms = freeOnly ? rooms.filter((r) => r.free) : rooms;
  const freeCount = rooms.filter((r) => r.free).length;

  return (
    <main className="app">
      <header>
        <h1>DCU Room Finder</h1>
        <p className="subtitle">
          {freeCount} of {rooms.length} rooms free right now
          {lastUpdated ? ` · updated ${lastUpdated.toLocaleTimeString()}` : ""}
        </p>
      </header>

      <BuildingFilter
        buildings={buildings}
        value={building}
        onChange={setBuilding}
        freeOnly={freeOnly}
        onFreeOnlyChange={setFreeOnly}
      />

      {error ? <p className="error">{error}</p> : <RoomList rooms={visibleRooms} />}
    </main>
  );
}
