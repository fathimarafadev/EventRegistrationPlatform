import { useState } from "react";
import axios from "axios";

function CreateEvent() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");

  const handleCreateEvent = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/events/",
        {
          title,
          description,
          date,
          location,
        }
      );

      alert("Event created successfully!");

      setTitle("");
      setDescription("");
      setDate("");
      setLocation("");
    } catch (error) {
      console.log(error);
      alert("Failed to create event");
    }
  };

  return (
    <div>
      <h2>Create Event</h2>

      <input
        type="text"
        placeholder="Event Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <br /><br />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />
      <br /><br />

      <button onClick={handleCreateEvent}>
        Create Event
      </button>
    </div>
  );
}

export default CreateEvent;