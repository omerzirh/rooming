import { RoomCard } from "../RoomCard/Roomcard";

const rooms = ["Room 1", "Room 2", "Room 3", "Room 4", "Room 5"];

export function RoomList() {
  return (
    <div className="h-72 overflow-auto flex flex-col gap-2">
      {rooms.map((room) => (
        <RoomCard key={room} name={room} />
      ))}
    </div>
  );
}
