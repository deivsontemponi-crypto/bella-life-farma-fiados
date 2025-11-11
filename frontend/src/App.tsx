import React from "react";
import { Route, Switch, Link } from "wouter";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Clients from "./pages/Clients";
import Dashboard from "./pages/Dashboard";
import Logo from "./assets/logo.png";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white shadow p-4 border-b">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={Logo} alt="Bella Life Farma" className="h-12" />
            <div>
              <div className="text-brand-brown font-semibold text-lg">Bella Life Farma</div>
              <div className="text-sm text-gray-500">Manipulação e Drogaria</div>
            </div>
          </div>
          <nav className="space-x-4">
            <Link href="/">Home</Link>
            <Link href="/clients">Clientes</Link>
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/login">Login</Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto p-6">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/login" component={Login} />
          <Route path="/clients" component={Clients} />
          <Route path="/dashboard" component={Dashboard} />
        </Switch>
      </main>
    </div>
  );
}
