import { useEffect, useState } from "react";
import { getEvents } from "../api/api";
import logo from "../assets/EventifyPasslogo.png";

export default function HomePage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    getEvents().then(setEvents);
  }, []);

  return (
    <div>

      

    {/* HERO SECTION */}
<section className="bg-brandOrange text-white py-20 text-center rounded-b-3xl shadow-md mb-14">
  <img src={logo} alt="EventifyPass logo" className="h-28 mx-auto" />
</section>



      {/* UPCOMING EVENTS */}
      <section className="p-6">
        <h2 className="text-4xl md:text-5xl font-bold text-brandDark mb-10">
          Upcoming Events
        </h2>

        {events.length === 0 ? (
          <p className="text-brandDark text-lg">No events found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div
                key={event.EventId}
                className="bg-white shadow-md p-6 rounded-xl border border-brandDark/20 hover:shadow-xl transition"
              >
                <p className="text-brandDark font-semibold text-lg">
                  {new Date(event.EventDate).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>

                <h3 className="text-2xl font-bold mt-2 text-brandDark">
                  {event.Title}
                </h3>

                <p className="text-brandDark/70 mt-2">
                  {event.Description}
                </p>

                <a
                  href={`/event/${event.EventId}`}
                  className="inline-block mt-4 text-brandOrange font-semibold hover:text-brandDark transition"
                >
                  View Details →
                </a>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
