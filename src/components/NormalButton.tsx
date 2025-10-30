export function NormalButton({ onClick }: { onClick: () => void }) {
  console.log("NormalButton rendered");
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
    >
      Normal Increment
    </button>
  );
}
