import { useState, useEffect, useMemo } from "react";

export function useCart() {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Failed to load cart from localstorage", error);
      return [];
    }
  });
// //   LocalStorage kya hota hai? 💾

// // LocalStorage browser ka ek storage system hota hai jisme hum data ko permanently store kar sakte hain.
// // Ye data browser me save rehta hai jab tak user manually clear na kare.

// // Matlab agar user page refresh kare ya browser band kare, tab bhi data delete nahi hota.

// // Simple Definition

// // 👉 LocalStorage = Browser me data store karne ki jagah.

//   // Persist cart to localstorage
//   LocalStorage kya hota hai? 💾

// LocalStorage browser ka ek storage system hota hai jisme hum data ko permanently store kar sakte hain.
// Ye data browser me save rehta hai jab tak user manually clear na kare.

// Matlab agar user page refresh kare ya browser band kare, tab bhi data delete nahi hota.

// Simple Definition

// 👉 LocalStorage = Browser me data store karne ki jagah.

// Example (Simple)
// localStorage.setItem("name", "Ansh");

// Ye browser me save karega:

// name : "Ansh"

// Ab agar aap page refresh karoge tab bhi data rahega.

// Data kaise retrieve karte hain
// const name = localStorage.getItem("name");
// console.log(name);

// Output:

// Ansh
// Data delete kaise karte hain

// Single item delete:

// localStorage.removeItem("name");

// Sab data delete:

// localStorage.clear();
// LocalStorage ka real use (Aapke cart project me)

// Aapke useCart hook me ye code hai:

// localStorage.setItem("cart", JSON.stringify(cart));

// Matlab:

// cart data
//    ↓
// string me convert
//    ↓
// browser storage me save

// Example stored data:

// cart : [{"id":1,"name":"Earbuds","price":99.99,"quantity":2}]
// Jab page reload hota hai

// Ye code run hota hai:

// const savedCart = localStorage.getItem("cart");

// Matlab:

// localStorage
//    ↓
// cart data
//    ↓
// React state me load

// Isliye user ka cart refresh ke baad bhi empty nahi hota.

// LocalStorage vs SessionStorage
// Feature	LocalStorage	SessionStorage
// Data lifetime	Permanent	Tab close hone tak
// Browser close	Data save rehta	Data delete ho jata
// Storage size	~5MB	~5MB
// Real world use cases

// LocalStorage use hota hai:

// 🛒 Shopping cart data

// 🔐 Login token

// 🌙 Dark / Light theme

// 🧑 User preferences

// 📝 Form data save

// Important Note

// LocalStorage sirf string store karta hai.

// Isliye objects ko store karne se pehle:

// JSON.stringify()

// aur read karte waqt:

// JSON.parse()

// use karte hain.

// Example:

// localStorage.setItem("cart", JSON.stringify(cart));

// // const cart = JSON.parse(localStorage.getItem("cart"));

// // ✅ Short me:
// // LocalStorage browser ka storage hai jisme data permanently store hota hai aur page refresh hone par bhi delete nahi hota.

// // Agar chaho to mai LocalStorage ka complete working diagram bhi bana sakta hoon (React cart example ke sath) jo 1 minute me concept clear kar deta hai.

// 2️⃣ Cart State
// const [cart, setCart] = useState(() => {
//   try {
//     const savedCart = localStorage.getItem("cart");
//     return savedCart ? JSON.parse(savedCart) : [];
//   } catch (error) {
//     console.error("Failed to load cart from localstorage", error);
//     return [];
//   }
// });
// Yaha kya ho raha hai

// 1️⃣ React state create ho rahi hai

// cart

// 2️⃣ Initial value localStorage se aa rahi hai

// Example:

// localStorage
// cart = [
//  {id:1, name:"Earbuds", price:99.99, quantity:2}
// ]

// Agar localStorage empty hai:

// cart = []
//  yeh cart kai change hone per save kareaga uper initlize hone ka coad hai phelai hi intialize kar dega

  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch (error) {
      console.error("Failed to save cart to localstorage", error);
    }
  }, [cart]);


//   3️⃣ Cart ko LocalStorage me Save karna
// useEffect(() => {
//   localStorage.setItem("cart", JSON.stringify(cart));
// }, [cart]);
// Matlab

// Jab bhi cart change hoga:

// cart change
//    ↓
// useEffect run
//    ↓
// localStorage update

// Example:

// cart = [{id:1, quantity:1}]

// save hoga:

// localStorage
// cart = "[{id:1, quantity:1}]"

  //Sync across tabs
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === "cart") {
        try {
          const newCart = JSON.parse(e.newValue || "[]");
          setCart(newCart);
        } catch (error) {
          console.error("Failed to parse cart from localstorage", error);
        }
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);



//   4️⃣ Multiple Tabs Sync
// window.addEventListener("storage", handleStorage);

// Agar user 2 tabs open kare:

// Tab 1
// Tab 2

// Tab1 me product add:

// cart updated

// Tab2 automatically update ho jayega.

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === product.id);
      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...currentCart, { ...product, quantity: 1 }];
    });
  };


//   5️⃣ Product Add Logic (Important)
// const addToCart = (product) => {
//   setCart((currentCart) => {

// Ye function ProductCard button click par run hota hai.

// 6️⃣ ProductCard se call kaise hota hai

// Aapka component:

// <button onClick={() => onAddToCart(product)}>

// Flow:

// ProductCard
//    ↓
// onAddToCart(product)
//    ↓
// App.jsx
//    ↓
// addToCart(product)
//    ↓
// useCart Hook
//    ↓
// cart update
// 7️⃣ Existing Product Check
// const existingItem = currentCart.find(
//   (item) => item.id === product.id
// );

// Check karta hai:

// cart me ye product already hai ya nahi
// Case 1: Product already cart me hai
// return currentCart.map((item) =>
//   item.id === product.id
//     ? { ...item, quantity: item.quantity + 1 }
//     : item
// );

// Example:

// cart before
// [
//  {id:1, quantity:1}
// ]

// User dubara add karta hai

// cart after
// [
//  {id:1, quantity:2}
// ]
// Case 2: Product new hai
// return [...currentCart, { ...product, quantity: 1 }];

// Example:

// cart before
// []

// After add:

// [
//  {id:1, name:"Earbuds", price:99.99, quantity:1}
// ]





  const removeFromCart = (productId) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== productId)
    );
  };


//   8️⃣ Product Remove
// const removeFromCart = (productId) => {
//   setCart((currentCart) =>
//     currentCart.filter((item) => item.id !== productId)
//   );
// };

// Example:

// cart before
// [1,2,3]

// remove id 2

// cart after
// [1,3]


// 1️⃣ Normal state update kaise hota hai

// Agar simple tarike se state update karein:

// setCart([...cart, product]);

// Yaha cart current state hai.

// Lekin problem ye hai ki React state updates async hote hain. Kabhi-kabhi latest state nahi milti.

// 2️⃣ Functional Update Pattern

// Is problem ko solve karne ke liye React me ek pattern use hota hai:

// setState((prevState) => {
//    // new state return karo
// })

// Cart example:

// setCart((currentCart) => {

// Yaha:









  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return;
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };
//   yeh + sign dubbani per active hoga aur add to cart function carticon  press karnai per active hoga


  //This is NOT required in React 19 or later
  const total = useMemo(() => {
    return Number(
      cart
        .reduce((sum, item) => {
          const itemTotal = item.price * (item.quantity || 0);
          return sum + itemTotal;
        }, 0)
        .toFixed(2)
    );
  }, [cart]);

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    total,
  };
}
// 2️⃣ reduce() ka use
// cart.reduce((sum, item) => {...}, 0)

// reduce() array ke sab items ko combine karke single value banata hai.

// Yaha:

// sum = total price
// item = cart ka ek product

// Initial value:

// 0

// Matlab total 0 se start hoga. baaki question.js mai padho




// 1️⃣ SessionStorage kya hota hai

// 👉 SessionStorage browser ka temporary storage hota hai.

// Features:

// Data tab close hone tak rehta hai

// Page refresh par data rehta hai

// Browser tab close hote hi data delete ho jata hai

// Example:

// sessionStorage.setItem("name", "Ansh");
// 2️⃣ Data read kaise karte hain
// const name = sessionStorage.getItem("name");
// console.log(name);

// Output:

// Ansh
// 3️⃣ Data delete kaise karte hain

// Single item:

// sessionStorage.removeItem("name");

// Sab delete:

// sessionStorage.clear();
// 4️⃣ Aapke Cart Hook me SessionStorage kaise use hoga

// Aapka code:

// const savedCart = localStorage.getItem("cart");

// Isko change karke:

// const savedCart = sessionStorage.getItem("cart");
// Save karte waqt
// sessionStorage.setItem("cart", JSON.stringify(cart));
// 5️⃣ Complete Example (SessionStorage Cart)
// import { useState, useEffect } from "react";

// export function useCart() {

//   const [cart, setCart] = useState(() => {
//     const savedCart = sessionStorage.getItem("cart");
//     return savedCart ? JSON.parse(savedCart) : [];
//   });

//   useEffect(() => {
//     sessionStorage.setItem("cart", JSON.stringify(cart));
//   }, [cart]);

//   const addToCart = (product) => {
//     setCart([...cart, { ...product, quantity: 1 }]);
//   };

//   return { cart, addToCart };
// }