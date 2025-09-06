"use client";
import { useState } from "react";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Qui andrà la logica di registrazione con Supabase
    setError("");
    alert(`SignUp attempted for ${email}`);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto bg-white p-8 rounded shadow mt-8 flex flex-col gap-4">
      <h2 className="text-2xl font-bold mb-2 text-[#d35400]">Sign Up</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="border p-2 rounded"
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        className="border p-2 rounded"
        required
      />
      {error && <div className="text-red-500">{error}</div>}
      <button type="submit" className="bg-[#d35400] text-white py-2 rounded font-semibold hover:bg-[#e67e22] transition">Sign Up</button>
    </form>
  );
}
