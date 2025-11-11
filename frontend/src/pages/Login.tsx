
import React, { useState } from "react";
import API from "../lib/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e: any) {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      alert("Logado! Atualize a página e navegue para Dashboard");
    } catch (err: any) {
      alert(err?.response?.data?.error || "Erro");
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <form onSubmit={handleLogin} className="space-y-3">
        <input value={email} onChange={e => setEmail(e.target.value)} className="w-full p-2 border rounded" placeholder="email" />
        <input value={password} onChange={e => setPassword(e.target.value)} type="password" className="w-full p-2 border rounded" placeholder="password" />
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Entrar</button>
      </form>
    </div>
  );
}
