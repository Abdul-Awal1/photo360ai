"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

const ReciveDataFromDiscord: React.FC = () => {
  const searchParams = useSearchParams();
  const code = searchParams.get("code");

  const [loading, setLoading] = useState(true);
  const [discordData, setDiscordData] = useState<any>(null);

  useEffect(() => {
    if (code) {
      sendCodeToBackend(code);
    }
  }, [code]);

  const sendCodeToBackend = async (code: string) => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/discord/login-user`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ code }),
        }
      );

      const data = await res.json();
      console.log("Backend Response:", data);

      if (data.success) {
        setDiscordData(data.savedData); // <--- DB data
      }
    } catch (err) {
      console.error("Error sending code:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center mt-20">Loading...</div>;

  if (!discordData) {
    return (
      <div className="text-center mt-20 text-red-500">
        No data received from backend.
      </div>
    );
  }

  return (
    <main>
      <section className="pt-32 pb-20 text-center hero-bg">
        <h1 className="text-4xl font-bold ">Discord Data Received</h1>

        <div className="mt-10 max-w-xl mx-auto bg-white shadow p-6 rounded">
          <h2 className="text-xl font-semibold mb-3">Saved Data:</h2>

          <pre className="text-left bg-gray-100 p-4 rounded overflow-auto">
            {JSON.stringify(discordData, null, 2)}
          </pre>
        </div>
      </section>
    </main>
  );
};

export default ReciveDataFromDiscord;
