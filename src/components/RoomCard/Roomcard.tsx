type RoomCardProps = {
  name: string;
};

export function RoomCard({ name }: RoomCardProps) {
  return (
    <div className="p-3 border border-gray-300 rounded">
      {name}
    </div>
  );
}
