export const usePostsStore = create((set) => ({
    posts: [],
    loading: false,
    error: null,
    fetchPosts: async () => {
        set({ loading: true, error: null });
        try {
            const res = await fetch(
                "https://jsonplaceholder.typicode.com/posts"

            );
            const data = await res.json;
            set({ posts: data, loading: false });
        } catch (error) {
            set({ error: "falied to fetch posts", loading: false});
        }

    }
}))


// यह कोड Zustand का use करके एक global store बना रहा है जिसमें posts fetch करने का logic है। मैं इसे line-by-line simple तरीके से समझाता हूँ। 👇

// 1️⃣ Store create करना
// export const usePostsStore = create((set) => ({

// यहाँ create() function से एक store बनाया जा रहा है।

// usePostsStore एक custom hook बन जाता है।

// इस hook को किसी भी component में use करके हम posts state access कर सकते हैं।

// set एक function है जिससे हम store की state update करते हैं।

// 2️⃣ Initial State
// posts: [],
// loading: false,
// error: null,

// यह store की initial state है।

// State	Meaning
// posts	API से आने वाले posts यहाँ store होंगे
// loading	API call चल रही है या नहीं
// error	अगर API fail हो जाए तो error message

// Example:

// API call start → loading: true

// API success → posts: data

// API fail → error: message

// 3️⃣ fetchPosts Function
// fetchPosts: async () => {

// यह एक async function है जो API से posts fetch करेगा।

// Component में इसे ऐसे use करेंगे:

// const fetchPosts = usePostsStore((state) => state.fetchPosts);
// 4️⃣ Loading Start करना
// set({ loading: true, error: null });

// API call शुरू होते ही:

// loading = true

// पुराने error को remove करने के लिए error = null

// यह UI में loader दिखाने के लिए useful है।

// Example:

// {loading && <p>Loading...</p>}
// 5️⃣ API Call
// const res = await fetch(
//   "https://jsonplaceholder.typicode.com/posts"
// );

// यह JSONPlaceholder API से posts ला रहा है।

// Example response:

// [
//   {
//     "userId": 1,
//     "id": 1,
//     "title": "post title",
//     "body": "post content"
//   }
// ]
// 6️⃣ Data को JSON में convert करना

// यहाँ आपके code में एक mistake है ❌

// const data = await res.json;

// सही code होना चाहिए:

// const data = await res.json();

// क्योंकि json() एक function है, इसलिए parentheses जरूरी हैं।

// 7️⃣ State Update करना
// set({ posts: data, loading: false });

// API success होने के बाद:

// posts में API data store होगा

// loading false हो जाएगा

// अब UI में posts दिख सकते हैं।

// 8️⃣ Error Handling
// catch (error) {
//   set({ error: "falied to fetch posts", loading: false });
// }

// अगर API fail हो जाए:

// error में message store होगा

// loading false

// UI में error दिखा सकते हैं:

// {error && <p>{error}</p>}
// 9️⃣ पूरा Flow

// Step by Step:

// fetchPosts() call हुआ

// loading = true

// API request गई

// data मिला

// posts = data

// loading = false

// अगर error आया:

// API fail

// error = "failed to fetch posts"

// loading = false

// 🔹 Component में Use Example
// const posts = usePostsStore((state) => state.posts);
// const loading = usePostsStore((state) => state.loading);
// const fetchPosts = usePostsStore((state) => state.fetchPosts);

// useEffect(() => {
//   fetchPosts();
// }, []);

// ✅ Summary

// यह store 3 चीजें manage कर रहा है:

// API data (posts)

// loading state

// error handling

// और fetchPosts() function API से data लाकर store में save करता है।

// अगर चाहो तो मैं तुम्हें यह भी समझा सकता हूँ कि Zustand में

// const { posts } = usePostsStore()

// और

// usePostsStore((state)=>state.posts)

// इन दोनों में difference क्या है (यह interview में बहुत पूछा जाता है) 🚀