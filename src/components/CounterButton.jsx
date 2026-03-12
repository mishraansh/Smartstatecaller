import { useCounterStore } from "../store/counterStore";
import React from 'react'

function CounterButton() {
        const increase = useCounterStore((state) => state.increase);
        const decrease = useCounterStore((state) => state.decrease);
      return (
        <div>
            <button onClick={decrease}>-</button>
            <button onClick={increase}>+</button>
        </div>
      )
 
}

export default CounterButton