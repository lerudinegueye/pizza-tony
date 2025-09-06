"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

type AuthFormProps = {
  mode: "signin" | "signup";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const supabase = createClientComponentClient();

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) {
      setError(error.message);
    } else {
      setSuccess("Check your email for a confirmation link!");
    }
    setLoading(false);
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
    } else {
      // Redirect to home page after successful login
      setTimeout(() => {
        router.push("/");
      }, 1000);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-sm mx-auto bg-white p-8 rounded shadow mt-8 flex flex-col gap-4">
      <h2 className="text-2xl font-bold mb-2 text-[#d35400]">
        {mode === "signin" ? "Sign In" : "Sign Up"}
      </h2>
      <form
        onSubmit={mode === "signin" ? handleSignIn : handleSignUp}
        className="flex flex-col gap-4"
      >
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
  {/* Show success message only for signup */}
  {success && mode === "signup" && <div className="text-green-600">{success}</div>}
        <button
          type="submit"
          className="bg-[#d35400] text-white py-2 rounded font-semibold hover:bg-[#e67e22] transition"
          disabled={loading}
        >
          {loading ? "Loading..." : mode === "signin" ? "Sign In" : "Sign Up"}
        </button>
      </form>
    </div>
  );
}
