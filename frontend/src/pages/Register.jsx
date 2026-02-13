import axios from "axios";
import { useState } from "react";

export default function Register() {
  const [data, setData] = useState({});

  const register = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/v1/auth/register",
        data
      );
      alert("Registered successfully");
      window.location = "/";
    } catch {
      alert("Error registering user");
    }
  };

  return (
    <div className="card">
      <h2>Register</h2>

      <input
        placeholder="Name"
        onChange={e => setData({ ...data, name: e.target.value })}
      />

      <input
        placeholder="Email"
        onChange={e => setData({ ...data, email: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={e => setData({ ...data, password: e.target.value })}
      />

      <button onClick={register}>Register</button>

      <div className="link">
        <a href="/">Back to login</a>
      </div>
    </div>
  );
}
