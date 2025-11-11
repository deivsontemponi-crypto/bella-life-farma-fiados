
import React, { useEffect, useState } from "react";
import API from "../lib/api";

export default function Clients() {
  const [clients, setClients] = useState<any[]>([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    (async () => {
      try {
        const res = await API.get("/clients", { headers: { Authorization: token ? `Bearer ${token}` : "" }});
        setClients(res.data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [token]);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Clientes</h2>
      <div className="space-y-2">
        {clients.map(c => (
          <div key={c.id} className="p-3 bg-white shadow rounded">
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">{c.name}</div>
                <div className="text-sm text-gray-600">{c.email || c.phone}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
