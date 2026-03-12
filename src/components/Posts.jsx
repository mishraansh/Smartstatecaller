import React, { useEffect } from "react";
import { usePostsStore } from "../store/postsStore";

function Posts() {

  const { posts, loading, error, fetchPosts } = usePostsStore();

  useEffect(() => {
    fetchPosts();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Posts</h1>

      {posts.map((post) => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}

    </div>
  );
}

export default Posts;


//  यह component store से data लेकर API call करता है और posts को manage करता है। इसे step-by-step समझते हैं। 👇

// 1️⃣ Store Import करना
// import { usePostsStore } from "../store/postsStore";

// यहाँ हम Zustand store hook import कर रहे हैं।

// usePostsStore() से हम store की state और functions access कर सकते हैं।

// Store में यह चीजें हैं:

// posts

// loading

// error

// fetchPosts()

// 2️⃣ React Hooks Import
// import React, { useEffect } from 'react'

// useEffect का use side effects के लिए होता है।

// जैसे:

// API call

// data fetching

// subscriptions

// 3️⃣ Component Create करना
// function Posts() {

// यह एक React functional component है।

// 4️⃣ Zustand Store से Data लेना
// const { posts, loading, error, fetchPosts } = usePostsStore();

// यह line store से state और function निकाल रही है।

// Variable	Meaning
// posts	API से आए हुए posts
// loading	API चल रही है या नहीं
// error	अगर API fail हो जाए
// fetchPosts	posts fetch करने वाला function
// 5️⃣ useEffect Run करना
// useEffect(() => {
//     fetchPosts()
// }, [fetchPosts])

// यह component mount होने पर API call करता है।

// Flow

// 1️⃣ Component render हुआ
// 2️⃣ useEffect run हुआ
// 3️⃣ fetchPosts() call हुआ
// 4️⃣ API से posts आए
// 5️⃣ store update हुआ

// [fetchPosts] dependency क्यों है?

// Dependency array बताता है कि useEffect कब run होगा।

// [fetchPosts]

// मतलब:

// अगर fetchPosts change होगा तो effect फिर run होगा।

// लेकिन आमतौर पर इसे ऐसे भी लिखा जाता है:

// useEffect(() => {
//   fetchPosts();
// }, []);

// यह sirf first render पर run होगा।

// 6️⃣ JSX Return
// return (
//   <div>Posts</div>
// )

// अभी यह सिर्फ text render कर रहा है।

// Posts अभी display नहीं हो रहे।

// 7️⃣ अगर posts दिखाने हों

// Example:

// return (
//   <div>
//     <h1>Posts</h1>

//     {loading && <p>Loading...</p>}
//     {error && <p>{error}</p>}

//     {posts.map((post) => (
//       <div key={post.id}>
//         <h3>{post.title}</h3>
//         <p>{post.body}</p>
//       </div>
//     ))}
//   </div>
// );
// 8️⃣ पूरा Flow
// Component load
//       ↓
// useEffect run
//       ↓
// fetchPosts() call
//       ↓
// API request
//       ↓
// Store update
//       ↓
// Component re-render
//       ↓
// Posts display

// ✅ Simple words में

// यह component:

// Zustand store से state ले रहा है

// component load होते ही API call कर रहा है

// posts को future में render करने के लिए ready कर रहा है

// अगर चाहो तो मैं तुम्हें Zustand का पूरा flow diagram (React + Zustand + API) भी समझा सकता हूँ — इससे concept बहुत clear हो जाता है। 🚀