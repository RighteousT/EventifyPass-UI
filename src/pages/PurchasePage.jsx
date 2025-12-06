import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { purchaseTicket, getEventById } from "../api/api";

export default function PurchasePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);

  // Fetch event details
  useEffect(() => {
    getEventById(id).then(setEvent);
  }, [id]);

  const [form, setForm] = useState({
    eventId: parseInt(id),
    quantity: 1,
    buyerName: "",
    buyerEmail: "",
    cardNumber: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await purchaseTicket(form);

    navigate("/confirmation", {
      state: { success: result.success, message: result.message },
    });
  };

  if (!event) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-3xl font-bold mb-4">
        Purchase Tickets for {event.Title}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="buyerName"
          placeholder="Full Name"
          className="w-full p-2 border rounded"
          onChange={handleChange}
          required
        />

        <input
          name="buyerEmail"
          type="email"
          placeholder="Email"
          className="w-full p-2 border rounded"
          onChange={handleChange}
          required
        />

        <input
          name="quantity"
          type="number"
          min="1"
          placeholder="Quantity"
          className="w-full p-2 border rounded"
          onChange={handleChange}
          required
        />

        <input
          name="cardNumber"
          placeholder="Card Number"
          className="w-full p-2 border rounded"
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Submit Order
        </button>
      </form>
    </div>
  );
}
