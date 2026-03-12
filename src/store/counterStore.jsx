import { create } from "zustand";

export const useCounterStore = create((set) => ({
  count: 0,

  increase: () => set((state) => ({ count: state.count + 1 })),

  decrease: () => set((state) => ({ count: state.count - 1 })),

  reset: () => set({ count: 0 }),
}));

// Ye code Zustand ka ek global store bana raha hai jisme counter ki state aur usko change karne wale functions defined hain. Chaliye line-by-line simple tarike se samjhte hain.

// 1️⃣ Zustand import
// import { create } from "zustand";

// Yaha hum Zustand library se create function import kar rahe hain.

// create() ka kaam:

// 👉 Global state store banana

// 2️⃣ Store create karna
// export const useCounterStore = create((set) => ({

// Yaha ek store create ho raha hai.

// useCounterStore ek custom hook jaisa function ban jata hai

// Isko components me use karke state aur actions access karte hain

// Example:

// const count = useCounterStore((state) => state.count);
// 3️⃣ Initial State
// count: 0,

// Ye initial state hai.

// Matlab jab app start hoga:

// count = 0
// 4️⃣ Increase function
// increase: () => set((state) => ({ count: state.count + 1 })),

// Ye function counter ko 1 se increase karta hai.

// Flow:

// count = 0
// ↓
// increase()
// ↓
// count = 1

// Yaha:

// state.count + 1

// Matlab previous value + 1

// 5️⃣ Decrease function
// decrease: () => set((state) => ({ count: state.count - 1 })),

// Ye function counter ko 1 se decrease karta hai.

// Example:

// count = 5
// ↓
// decrease()
// ↓
// count = 4
// 6️⃣ Reset function
// reset: () => set({ count: 0 }),

// Ye function counter ko wapas 0 kar deta hai.

// Example:

// count = 10
// ↓
// reset()
// ↓
// count = 0
// 7️⃣ set() kya karta hai

// set() Zustand ka state update function hai.

// Ye store ki state ko update karta hai aur component ko re-render kar deta hai.

// Example:

// Button click
// ↓
// increase()
// ↓
// set() state update
// ↓
// Component re-render
// ↓
// UI update
// 8️⃣ Store ka final structure
// useCounterStore
//       │
//       ├── count (state)
//       ├── increase()
//       ├── decrease()
//       └── reset()
// 9️⃣ Component me kaise use hoga

// Example:

// import { useCounterStore } from "../store/counterStore";

// function Counter() {
//   const { count, increase, decrease, reset } = useCounterStore();

//   return (
//     <div>
//       <h2>{count}</h2>
//       <button onClick={decrease}>-</button>
//       <button onClick={increase}>+</button>
//       <button onClick={reset}>Reset</button>
//     </div>
//   );
// }

// ✅ Short definition (Interview style):

// Zustand store ek function hota hai jisme state aur actions define kiye jate hain, aur set() function state ko update karne ke liye use hota hai.

// 💡 Agar chaho to mai Zustand ka flow diagram (Component → Store → UI Update) bhi bana kar samjha sakta hoon, jisse concept Redux aur Context se bhi clear ho jayega.

// state ko parameter mai kyun rakah gaya hai

// Bahut achha question hai 👍
// Tum pooch rahe ho state ko parameter me kyun rakha gaya hai.

// Code ka part:

// increase: () => set((state) => ({ count: state.count + 1 }))

// Chalo isko step-by-step samjhte hain.

// 1️⃣ state kya hota hai

// state store ki current value hoti hai.

// Example:

// {
//   count: 5
// }

// To yaha:

// state.count

// ka matlab hai:

// current count value
// 2️⃣ Parameter me kyun diya

// set() function me jab hum previous state par depend karte hain, tab hum function use karte hain:

// set((state) => {...})

// Yaha:

// state = previous state

// Example:

// count = 5

// phir:

// state.count + 1

// result:

// 6
// 3️⃣ Agar state parameter na use kare

// Agar aisa likho:

// set({ count: count + 1 })

// To problem ho sakti hai kyunki:

// count ki latest value nahi milegi

// async updates me bug aa sakta hai

// Isliye previous state lene ke liye function use karte hain.

// 4️⃣ Real Flow
// Button Click
//    ↓
// increase()
//    ↓
// set((state) => ...)
//    ↓
// state.count + 1
//    ↓
// store update
//    ↓
// component re-render
// 5️⃣ Example

// Current state:

// {
//   count: 3
// }

// Code run:

// state.count + 1

// Result:

// {
//   count: 4
// }
// 6️⃣ Reset me state kyun nahi
// reset: () => set({ count: 0 })

// Yaha previous state ki zarurat nahi hai.

// Isliye direct object diya.

// ✅ Simple Definition

// state parameter me isliye diya jata hai taaki previous state ki value mil sake aur uske basis par new state calculate ki ja sake.

// 💡 Agar chaho to mai tumhe Zustand ka ek advanced concept bhi samjha sakta hoon — "Selector Pattern" jo React performance optimization ke liye bahut important hai aur interviews me bhi poocha jata hai.



