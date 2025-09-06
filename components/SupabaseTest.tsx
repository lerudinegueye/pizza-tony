"use client";
import { useEffect, useState } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

export default function SupabaseTest() {
  const [status, setStatus] = useState("Testing connection...");

  useEffect(() => {
    const supabase = createClientComponentClient();
    supabase
      .from("categories")
      .select("id")
      .limit(1)
      .then(({ error }) => {
        if (error) {
          setStatus("❌ Connection failed: " + error.message);
        } else {
          setStatus("✅ Supabase connection successful!");
        }
      });
  }, []);

  return (
    <div className="p-4 bg-white rounded shadow text-center mt-8">
      <strong>Supabase Test:</strong>
      <div>{status}</div>
    </div>
  );
}
