import { useState } from "react";
import QueueForm from "./components/QueueForm";
import "./App.css";
import QueueDisplay from "./components/QueueDisplay";

function App() {
  const [queue, setQueue] = useState([]);
  const addToQueue = (customer) => {
    // add data to Queue
    setQueue([...queue, { ...customer, id: Date.now(), status: "waiting" }]);
  };
  const updateStatus = (id, newStatus) => {
    // change data in Queue
    setQueue(
      queue.map((customer) => 
        customer.id === id ? { ...customer, status: newStatus } : customer
      ),
    );
  };
  const removeFormQueue = (id) => {
    // remove data Queue
    setQueue(queue.filter((customer) => customer.id !== id));
  };

  return (
    <div className="app">
      <header>
        <h1>Queue Mangement System</h1>
        <p>Manage your customers efficiently</p>
      </header>
      <main>
        <QueueForm onAdd={addToQueue} />
        <QueueDisplay
          queue={queue}
          onUpdateStatus={updateStatus}
          onRemove={removeFormQueue}
        />
      </main>
    </div>
  );
}

// setQueue([...queue, { ...customer, id: Date.now(), status: "waiting" }])
// ...queue -- jo purana data tha usai copy karo usai hatana nahin hai refresh ka baad
// ...customer -- jo naya data aa raha hai usi bhi andar dalo id status apni aur sai add karo
//   )

// 👉 पुरानी queue को copy करो
// 👉 नया customer object बनाओ
// 👉 उसमें id और status add करो
// 👉 queue में push कर दो

// 💡 React में यह pattern बहुत common है:

// setState([...oldData, newData])

export default App;
