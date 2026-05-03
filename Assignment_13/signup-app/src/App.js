import React, { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const validate = () => {
    // Email validation
    if (!email.includes("@")) {
      setMessage("Invalid Email");
      return;
    }

    // Password validation
    if (password.length < 6) {
      setMessage("Password must be at least 6 characters");
      return;
    }

    setMessage("Signup Successful!");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Signup Form</h1>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={validate}>Signup</button>

      <p>{message}</p>
    </div>
  );
}

export default App;