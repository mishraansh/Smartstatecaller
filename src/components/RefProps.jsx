import { useRef, forwardRef } from "react";

// Input component that accepts a ref prop
const CustomInput = forwardRef(({ label, placeholder, className }, ref) => {
  return (
    <div className="mb-4">
      <label className="block text-gray-700 font-medium mb-2">{label}</label>
      <input
        ref={ref}
        type="text"
        placeholder={placeholder}
        className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
      />
    </div>
  );
});
// displayName React component की एक property है जो debugging और React DevTools में component का readable नाम दिखाने के लिए use होती है।
// 2️⃣ displayName लगाने के बाद
// const CustomInput = () => {
//   return <input type="text" />;
// };

// CustomInput.displayName = "CustomInput";

// अब React DevTools में component का नाम साफ दिखाई देगा:

// CustomInput
// 4️⃣ Simple समझो
// displayName = component ka readable naam

// 👉 यह debugging और React DevTools में component पहचानने के लिए होता है।

CustomInput.displayName = "CustomInput";

export default function RefProps() {
// का use DOM element ko directly access karne ke liye किया जाता है।
// useRef एक React Hook है।

// 1️⃣ useRef क्या है

// Definition:

// useRef एक hook है जो DOM element या value का reference store करता है और re-render के बाद भी वही value बनी रहती है।

// Syntax:

// const refName = useRef(initialValue);

// तुम्हारे code में:

// const inputRef = useRef(null);
// const secondInputRef = useRef(null);

// यहाँ:

// Variable	Meaning
// inputRef	first input का reference
// secondInputRef	second input का reference
// null	शुरू में कोई DOM element attach नहीं है


  const inputRef = useRef(null);
  const secondInputRef = useRef(null);
//   “first input का reference” का मतलब है:
// 👉 React को उस input element का direct address मिल जाता है, ताकि हम JavaScript से उस input को control कर सकें।

// इसे step-by-step समझो।
// “first input का reference” का मतलब है:
// 👉 React को उस input element का direct address मिल जाता है, ताकि हम JavaScript से उस input को control कर सकें।

// इसे step-by-step समझो।
// inputRef → इस input element का reference store करेगा
  const focusInput = () => {
    inputRef.current?.focus();
    // Reference का मतलब है उस element का direct connection / pointer।
    // inputRef.current = <input DOM element>
    // 👉 first input पर cursor focus कर देगा।

  };

  const getInputValue = () => {
    if (inputRef.current) {
      alert(`Input value: ${inputRef.current.value}`);
    //   yadi input ref current true hai toh  alert bejega  jo esh input ki value mai aayega
    }
  };

  const clearInput = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
      inputRef.current.focus();
    }
  };

  const focusSecondInput = () => {
    secondInputRef.current?.focus();
  };

  return (
    <section className="p-8 bg-white rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold mb-4 text-gray-800">Ref Props</h2>
      <p className="text-gray-600 mb-6">
        Refs provide a way to access DOM nodes or React elements directly. Use{" "}
        <code className="bg-gray-100 px-2 py-1 rounded text-sm">
          forwardRef
        </code>{" "}
        to pass refs to child components.
      </p>

      <div className="space-y-6">
        <div className="bg-blue-50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">
            Try it out:
          </h3>

          <CustomInput
            ref={inputRef}
            label="First Input (with ref)"
            placeholder="Type something..."
          />

          <CustomInput
            ref={secondInputRef}
            label="Second Input (with ref)"
            placeholder="Type something else..."
          />

          <div className="flex flex-wrap gap-3 mt-4">
            <button
              onClick={focusInput}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            >
              Focus First Input
            </button>
            <button
              onClick={focusSecondInput}
              className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition"
            >
              Focus Second Input
            </button>
            <button
              onClick={getInputValue}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
            >
              Get First Input Value
            </button>
            <button
              onClick={clearInput}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Clear First Input
            </button>
          </div>
        </div>

        <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
          <h4 className="font-semibold text-gray-800 mb-2">
            When to use refs:
          </h4>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Managing focus, text selection, or media playback</li>
            <li>Triggering imperative animations</li>
            <li>Integrating with third-party DOM libraries</li>
            <li>Accessing DOM measurements (scroll position, element size)</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
// button trigger-- function trigger--  input ref triiger--then change the switchaition-- input render
// 📌 React में ref (Reference) prop की परिभाषा

// Definition:

// ref prop React का एक special prop है जिसका use DOM elements या React components का direct reference (सीधा access) लेने के लिए किया जाता है।

// इसकी मदद से हम JavaScript से element को directly control कर सकते हैं।
// 🧠 Interview Definition

// Ref prop React का special prop है जिसका use DOM elements या components का direct reference लेने और उन्हें programmatically control करने के लिए किया जाता है।