"use client";

import { useEffect, useState } from "react";

export default function SetPasswordPage() {
  console.log("Entering the set password page");

  const [token, setToken] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [valid, setValid] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tokenFromUrl = params.get("token");

    if (!tokenFromUrl) return;

    setToken(tokenFromUrl);

    fetch(`/api/verify-token?token=${tokenFromUrl}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setValid(true);
        else setError(data.error);
      });
  }, []);

  async function handleSubmit(e: any) {
    e.preventDefault();

    const res = await fetch("/api/set-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        token,
        username,
        password,
      }),
    });

    const data = await res.json();

    if (data.success) {
      window.location.href = "/login";
    } else {
      setError(data.error);
    }
  }

  if (error) return <div>{error}</div>;

  if (!valid) return <div>Virifying token...</div>;

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl mb-4">Set your account details</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          placeholder="User Name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border p-2"
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2"
        />

        <button className="bg-black text-white p-2">Save</button>
      </form>
    </div>
  );
}
