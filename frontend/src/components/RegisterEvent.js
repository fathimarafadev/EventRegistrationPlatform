import { useState } from "react";
import axios from "axios";

function RegisterEvent() {
  const [userId, setUserId] = useState("");
  const [eventId, setEventId] = useState("");

  const handleRegister = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/register_for_event/",
        {
          user_id: userId,
          event_id: eventId,
        }
      );

      alert(response.data.message);

      setUserId("");
      setEventId("");
    } catch (error) {
      if (error.response) {
        alert(error.response.data.error);
      } else {
        alert("Something went wrong!");
      }
    }
  };

  return (
    <div>
      <h2>Register For Event</h2>

      <input
        type="number"
        placeholder="User ID"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
      />

      <br />
      <br />

      <input
        type="number"
        placeholder="Event ID"
        value={eventId}
        onChange={(e) => setEventId(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleRegister}>
        Register Event
      </button>
    </div>
  );
}

export default RegisterEvent;