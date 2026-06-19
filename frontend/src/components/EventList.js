import { useState, useEffect } from "react";
import axios from "axios";

function EventList() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/events/");
      setEvents(response.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load events");
    }
  };

  return (
    <div>
      <h2>Available Events</h2>

      {events.map((event) => (
        <div key={event.id}>
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <p>Date: {event.date}</p>
          <p>Location: {event.location}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default EventList;