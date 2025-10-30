import { memo } from "react";

export const MemoButton = memo(function MemoButton({
  onclick,
}: {
  onclick: () => void;
}) {
  console.log("MemoButton rendered");
  return (
    <button
      onClick={onclick}
      className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
    >
      Memoized Increment
    </button>
  );
});
