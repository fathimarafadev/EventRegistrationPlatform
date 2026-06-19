import { useState } from "react";
import axios from "axios";
import Login from "./components/Login"; 
import EventList from "./components/EventList";
import CreateEvent from "./components/CreateEvent";
import RegisterEvent from "./components/RegisterEvent";

function App() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

const handleRegister = async () => {
  try {
    const response = await axios.post(
      "http://127.0.0.1:8000/api/register/",
      {
        username: username,
        email: email,
        password: password,
      }
    );

    alert(response.data.message);

    setUsername("");
    setEmail("");
    setPassword("");
  } catch (error) {
    console.log(error);

    if (error.response) {
      alert(error.response.data.error);
    } else {
      alert("Something went wrong!");
    }
  }
};

  return (
    <div className="App">
      <h1>Event Registration Platform</h1>
      <h2>Register</h2>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <br />
      <br />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <br />

      <button onClick={handleRegister}>Register</button>
      <hr />
      <Login /> 
      <hr />
      <EventList />
      <hr /> 
      <CreateEvent />
      <hr />
      <RegisterEvent />
      
  


    </div>
    
  );
}

export default App;