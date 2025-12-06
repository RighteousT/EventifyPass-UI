import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getEventById } from "../api/api";

export default function EventDetailsPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    getEventById(id).then(setEvent);
  }, [id]);

  if (!event) {
    return <p className="p-6 text-navy">Loading event details...</p>;
  }

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold text-navy mb-4">{event.Title}</h1>

      <p className="text-gray-700 text-lg mb-2">
        <span className="font-semibold text-navy">Date:</span>{" "}
        {new Date(event.EventDate).toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        })}
      </p>

      <p className="text-gray-700 text-lg mb-2">
        <span className="font-semibold text-navy">Time:</span> {event.EventTime}
      </p>

      <p className="text-gray-700 text-lg mb-6">
        <span className="font-semibold text-navy">Location:</span>{" "}
        {event.Location}
      </p>

      <p className="text-gray-800 text-md leading-relaxed mb-8">
        {event.Description}
      </p>

      <a
        href={`/purchase/${event.EventId}`}
        className="inline-block bg-teal text-navy font-bold px-6 py-3 rounded-lg shadow 
                   hover:bg-softred hover:text-white transition"
      >
        Purchase Tickets
      </a>
    </div>
  );
}
