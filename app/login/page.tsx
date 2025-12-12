"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <div className="flexCenter h-screen">
      <form onSubmit={handleLogin} className="flex flex-col gap-5 p-8 bg-white shadow-md rounded-xl w-[350px]">
        <h2 className="bold-24 text-center">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="p-3 border rounded-lg"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="p-3 border rounded-lg"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn_green py-3 rounded-lg text-white">Login</button>

        <p className="text-center">
          Don’t have an account?
          <Link className="text-blue-600 ml-1" href="/signup">Signup</Link>
        </p>
      </form>
    </div>
  );
}
