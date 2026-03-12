//  parameter mai currentcart kyun likha hai

// Aapke useCart hook me ye code hai:

// setCart((currentCart) => {

// Aapka question hai: parameter me currentCart kyun likha hai? 🤔

// Isko step-by-step samajhte hain.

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

// currentCart = latest cart state
// 3️⃣ Example se samjho

// Suppose cart me:

// cart = [
//  {id:1, quantity:1}
// ]

// User rapidly 2 baar Add button click karta hai.

// Agar aap ye likho:

// setCart([...cart, product]);

// to dono update me same old state use ho sakti hai.

// Result:

// cart = [
//  {id:1, quantity:1}
//  {id:1, quantity:1}
// ]

// ❌ wrong behaviour

// 4️⃣ Correct way
// setCart((currentCart) => {

// React automatically latest state pass karta hai.

// Example:

// currentCart = [
//  {id:1, quantity:1}
// ]

// Fir update:

// return [...currentCart, product];

// Ab state correct update hogi.

// 5️⃣ Aapke code me use
// setCart((currentCart) => {
//   const existingItem = currentCart.find(
//     (item) => item.id === product.id
//   );

// Yaha currentCart latest cart data hai jisme aap:

// product find karte ho

// quantity update karte ho

// ya naya item add karte ho

// 6️⃣ currentCart naam zaroori nahi hai

// Ye sirf variable name hai.

// Aap ye bhi likh sakte ho:

// setCart((prevCart) => {

// ya

// setCart((cartState) => {

// Sab same kaam karega.

// 7️⃣ Short Definition

// 👉 currentCart React ka latest state value hota hai jo functional state update me parameter ke through milta hai.

// ✅ Rule yaad rakho (React interview me puchte hain)

// Jab new state previous state par depend karti ho, tab use karo:

// setState((prevState) => newState)

// Agar chaho to mai aapke pure useCart hook ka visual flow diagram bhi bana sakta hoon, jisse custom hook + state update 100% clear ho jayega.



//   const updateQuantity = (productId, quantity) => {
//     if (quantity < 1) return;
//     setCart((currentCart) =>
//       currentCart.map((item) =>
//         item.id === productId ? { ...item, quantity } : item
//       )
//     );
//   }; eska logic samjho

// Aapka function:

// const updateQuantity = (productId, quantity) => {
//   if (quantity < 1) return;
//   setCart((currentCart) =>
//     currentCart.map((item) =>
//       item.id === productId ? { ...item, quantity } : item
//     )
//   );
// };

// Iska logic step-by-step samjhte hain. 👇

// 1️⃣ Function ka purpose

// updateQuantity ka kaam hai:

// 👉 cart me kisi specific product ki quantity change karna

// Example:

// Product: Earbuds
// Old Quantity: 1
// New Quantity: 3
// 2️⃣ Function parameters
// (productId, quantity)
// Parameter	Meaning
// productId	kis product ko update karna hai
// quantity	nayi quantity kya hogi

// Example call:

// updateQuantity(1, 3)

// Matlab:

// Product ID = 1
// Quantity = 3
// 3️⃣ Quantity validation
// if (quantity < 1) return;

// Matlab:

// quantity 1 se kam nahi ho sakti

// Example:

// updateQuantity(1, 0)

// to function stop ho jayega.

// Reason: cart me quantity 0 ya negative nahi honi chahiye.

// 4️⃣ State update
// setCart((currentCart) =>

// Yaha React ka functional update pattern use ho raha hai.

// currentCart = latest cart state

// Example cart:

// [
//  {id:1, name:"Earbuds", price:100, quantity:1},
//  {id:2, name:"Watch", price:200, quantity:1}
// ]
// 5️⃣ Map function
// currentCart.map((item) =>

// map() array ke har item par loop chalata hai.

// Example:

// item1
// item2
// item3
// 6️⃣ Condition check
// item.id === productId

// Check karta hai:

// kya ye wahi product hai jisko update karna hai

// Example:

// productId = 1

// Cart:

// id:1  ✅ match
// id:2  ❌ no match
// 7️⃣ Quantity update
// { ...item, quantity }

// Ye object spread operator use karta hai.

// Example:

// Old item:

// { id:1, name:"Earbuds", price:100, quantity:1 }

// New item:

// { id:1, name:"Earbuds", price:100, quantity:3 }

// Matlab:

// old data copy
// +
// new quantity replace
// 8️⃣ Agar id match nahi hoti
// : item

// Matlab:

// product change nahi hoga

// Example:

// id:2

// same rahega.

// 9️⃣ Final result

// Example:

// Cart before
// [
//  {id:1, name:"Earbuds", quantity:1},
//  {id:2, name:"Watch", quantity:2}
// ]

// Call:

// updateQuantity(1,3)
// Cart after
// [
//  {id:1, name:"Earbuds", quantity:3},
//  {id:2, name:"Watch", quantity:2}
// ]

// Sirf selected product update hua.

// 🔟 Visual Flow
// updateQuantity(1,3)
//         ↓
// currentCart
//         ↓
// map() loop
//         ↓
// id match ?
//         ↓
// YES → quantity update
// NO  → item same
//         ↓
// new cart array
//         ↓
// setCart()
// 1️⃣1️⃣ Important React Concept

// Ye code immutability follow karta hai.

// Matlab:

// ❌ direct change nahi

// item.quantity = 3

// ✅ new object create

// {...item, quantity:3}

// Isse React properly re-render karta hai.

// ✅ Short me:
// updateQuantity function cart ke array me se specific product find karta hai aur uski quantity update karke naya cart array create karta hai.

// Agar chaho to mai addToCart, removeFromCart, aur updateQuantity ka comparison diagram bhi bana sakta hoon, jo React interviews me bahut help karta hai.

// likin woh toh addcart ka function bhi karata hai

// Achha question hai 👍
// Aap keh rahe ho “updateQuantity bhi to addCart jaisa hi kaam kar raha hai?”

// Dono thode similar lagte hain, lekin kaam different hai. Chaliye clear karte hain.

// 1️⃣ addToCart kya karta hai

// addToCart ka kaam hai product ko cart me add karna.

// Agar product already cart me hai to quantity +1 kar deta hai.

// Example:

// Cart before

// [
//  {id:1, quantity:1}
// ]

// User Add to Cart click karta hai

// Cart after

// [
//  {id:1, quantity:2}
// ]

// Matlab:

// Add button click
//        ↓
// addToCart()
//        ↓
// quantity +1
// 2️⃣ updateQuantity kya karta hai

// updateQuantity ka kaam hai user jo quantity de usko set karna.

// Example:

// Cart before

// [
//  {id:1, quantity:1}
// ]

// User quantity input me 5 likhta hai

// updateQuantity(1,5)

// Cart after

// [
//  {id:1, quantity:5}
// ]

// Matlab:

// User quantity change karta hai
//         ↓
// updateQuantity()
//         ↓
// exact value set
// 3️⃣ Difference
// Function	Kaam
// addToCart	product add karta hai / quantity +1
// updateQuantity	quantity ko specific value par set karta hai
// 4️⃣ Real UI Example

// Shopping cart me 2 buttons hote hain:

// [ + ]  [ - ]  quantity input
// Add to cart button
// Add to Cart
//      ↓
// addToCart(product)
// Quantity change
// User 3 type karta hai
//        ↓
// updateQuantity(productId,3)
// 5️⃣ Simple Example

// Product quantity = 1

// Case 1
// addToCart(product)

// Result:

// 1 → 2
// Case 2
// updateQuantity(1,5)

// Result:

// 1 → 5

// ✅ Short me

// addToCart → quantity increase karta hai

// updateQuantity → quantity direct set karta hai

// Agar chaho to mai useCart hook ka poora flow diagram (App → ProductCard → Cart → Hook) bana kar bhi samjha sakta hoon. Ye React architecture samajhne me bahut help karega.

//  const total = useMemo(() => {
//     return Number(
//       cart
//         .reduce((sum, item) => {
//           const itemTotal = item.price * (item.quantity || 0);
//           return sum + itemTotal;
//         }, 0)
//         .toFixed(2)
//     );
//   }, [cart]);  esh coad ka matlab samjhaiyai

// Aapka code:

// const total = useMemo(() => {
//   return Number(
//     cart
//       .reduce((sum, item) => {
//         const itemTotal = item.price * (item.quantity || 0);
//         return sum + itemTotal;
//       }, 0)
//       .toFixed(2)
//   );
// }, [cart]);

// Iska main purpose hai: cart ka total price calculate karna.
// Chaliye isko step-by-step samjhte hain.

// 1️⃣ useMemo kya kar raha hai
// useMemo(() => { ... }, [cart])

// Matlab:

// Jab cart change hoga tabhi total dobara calculate hoga.

// Agar cart change nahi hua → calculation dobara run nahi hogi.

// Ye performance optimization hai.

// Flow:

// cart change
//    ↓
// useMemo run
//    ↓
// total calculate
// 2️⃣ reduce() ka use
// cart.reduce((sum, item) => {...}, 0)

// reduce() array ke sab items ko combine karke single value banata hai.

// Yaha:

// sum = total price
// item = cart ka ek product

// Initial value:

// 0

// Matlab total 0 se start hoga.

// 3️⃣ Item total calculate
// const itemTotal = item.price * (item.quantity || 0);

// Example item:

// {
//  id:1,
//  price:100,
//  quantity:2
// }

// Calculation:

// 100 × 2 = 200

// (item.quantity || 0) ka matlab:

// agar quantity undefined ho

// to 0 use karo

// 4️⃣ Sum update
// return sum + itemTotal;

// Example:

// Cart:

// [
//  {price:100, quantity:2},
//  {price:50, quantity:1}
// ]

// Step-by-step:

// sum = 0
// 0 + (100×2) = 200
// 200 + (50×1) = 250

// Final result:

// 250
// 5️⃣ .toFixed(2)
// .toFixed(2)

// Ye number ko 2 decimal places me convert karta hai.

// Example:

// 250 → "250.00"

// Note:
// toFixed() string return karta hai.

// 6️⃣ Number()
// Number(...)

// Ye string ko wapas number me convert karta hai.

// Example:

// "250.00" → 250
// 7️⃣ Final Result

// Example cart:

// [
//  {price:100, quantity:2},
//  {price:50, quantity:1}
// ]

// Calculation:

// 100×2 = 200
// 50×1 = 50

// Total:

// 250
// 8️⃣ Simple words me

// Ye code:

// 1️⃣ Cart ke sab products ko loop karta hai
// 2️⃣ Har product ka price × quantity nikalta hai
// 3️⃣ Sabko add karta hai
// 4️⃣ 2 decimal me format karta hai
// 5️⃣ Cart change hone par hi dobara calculate karta hai

// ✅ Short definition

// Ye code cart ke sab products ka total price calculate karta hai aur useMemo ki help se unnecessary recalculation ko avoid karta hai.

// Agar chaho to mai reduce() ka visual diagram (step-by-step iteration) bhi bana sakta hoon, jisse ye concept 100% clear ho jayega.