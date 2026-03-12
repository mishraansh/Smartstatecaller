import { useCounterStore } from "../store/counterStore";
import React from "react";
import  "./App.css";

function Counter() {
  const { count, increase, decrease, reset } = useCounterStore();

  return (
    <div>
      <h2>Count : {count}</h2>

      <button onClick={decrease}>-</button>
      <button onClick={increase}>+</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default Counter;










// Chaliye aapke Counter component ko step-by-step simple language me samjhte hain.

// 1️⃣ Store import
// import { useCounterStore } from "../store/counterStore";

// Yaha aap Zustand store import kar rahe ho.

// useCounterStore ek custom hook hai jisme:

// count state hai

// increase, decrease, reset functions hain

// Ye store global state manage karta hai.

// 2️⃣ React import
// import React from "react";

// Ye React library ko import karta hai jisse hum component bana sakte hain.

// (React 17+ me kabhi-kabhi optional hota hai.)

// 3️⃣ CSS import
// import "./App.css";

// Ye styling ke liye CSS file import kar raha hai.

// ⚠️ Usually Counter.jsx me Counter.css use karte hain, lekin App.css bhi kaam karega.

// 4️⃣ Counter component
// function Counter() {

// Ye ek React functional component hai.

// Component ka kaam:

// 👉 Counter UI show karna
// 👉 Button click par count change karna

// 5️⃣ Zustand store se data lena
// const { count, increase, decrease, reset } = useCounterStore();

// Yaha store se state aur functions destructure ho rahe hain.

// Variable	Kaam
// count	current counter value
// increase	count +1 karega
// decrease	count -1 karega
// reset	count ko 0 karega

// Example state:

// count = 5
// 6️⃣ JSX UI
// return (
//   <div>

// Yaha UI render ho raha hai.

// 7️⃣ Count show karna
// <h2>Count : {count}</h2>

// Screen par dikhega:

// Count : 0

// Agar button click karo:

// Count : 1
// Count : 2
// 8️⃣ Decrease button
// <button onClick={decrease}>-</button>

// Button click → function run

// count - 1

// Example:

// count = 5
// ↓
// decrease
// ↓
// count = 4
// 9️⃣ Increase button
// <button onClick={increase}>+</button>

// Button click → function run

// count + 1

// Example:

// count = 2
// ↓
// increase
// ↓
// count = 3
// 🔟 Reset button
// <button onClick={reset}>Reset</button>

// Button click → count 0

// Example:

// count = 10
// ↓
// reset
// ↓
// count = 0
// 1️⃣1️⃣ Export
// export default Counter;

// Isse component App.jsx me use ho sakta hai.

// Example:

// import Counter from "./components/Counter";
// 🔁 Complete Flow
// Button Click
//    ↓
// Zustand Action (increase/decrease/reset)
//    ↓
// Store Update
//    ↓
// Component Re-render
//    ↓
// UI Update
// ✅ Final UI Example

// Screen par kuch aisa dikhega:

// Count : 0

// [ - ]  [ + ]  [ Reset ]

// ✅ Short definition

// Ye component Zustand store se counter state leta hai aur buttons ke through state ko update karta hai.

// Agar chaho to mai tumhe Zustand ka real project example (Todo App / Cart App) bhi sikha sakta hoon — jo portfolio aur interviews ke liye bahut strong project hota hai.