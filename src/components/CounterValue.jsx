import { useCounterStore } from "../store/counterStore";
import React from "react";

function CounterValue() {
  const count = useCounterStore((state) => state.count);
  return (
    <div>
      <h2>Count: {count}</h2>
    </div>
  );
}

export default CounterValue;
