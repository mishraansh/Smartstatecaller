import { useState } from "react";
import { FaUserPlus } from "react-icons/fa";

export default function QueueForm({ onAdd }) {
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !service.trim()) return;
     onAdd({ name, service }); //   data kai rup mai object bheja jata  hai arrey mai object save ho raha hai
    setName(""); //name aur service dono ko khale karo data submit kai baad
    setService("");
  };
  return (
    <>
      <form className="queue-form" onSubmit={handleSubmit}>
        <h2>Add to queue</h2>
        <div className="form-group">
          <input
            placeholder="Customer name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
          />
        </div>
        <br />

        <div className="form-group">
          <select value={service} onChange={(e) => setService(e.target.value)}>
            <option value="">services</option>
            <option value="consultationt">consultation</option>
            <option value="payment">payment</option>
            <option value="support">support</option>
          </select>
        </div>
        <br />
        <button type="submit">
          <FaUserPlus />
          Add Customer
        </button>
      </form>
    </>
  );
}
