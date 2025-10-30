import { useMemo } from "react";

interface Props {
  count: number;
}

export function ExpensiveList({ count }: Props) {
  console.log("ExpensiveList rendered");

  // Simulating expensive calculation
  const numbers = useMemo(() => {
    console.log("Calculating numbers...");
    const nums = [];
    for (let i = 0; i < 2000000; i++) {
      nums.push(i);
    }
    return nums.slice(0, count);
  }, [count]);

  return (
    <div className="p-4 border rounded bg-gray-100 text-black">
      <p>
        Showing first <strong>{numbers.length}</strong>
      </p>
    </div>
  );
}
