import { useEffect, useState } from "react";

const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function App() {
  const [message, setMessage] = useState("Loading backend...");

  useEffect(() => {
    fetch(`${apiUrl}/api/hello`)
      .then((response) => response.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Backend not reachable yet"));
  }, []);

  return (
    <main style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>Odoo Hackathon</h1>
      <p>{message}</p>
    </main>
  );
}
