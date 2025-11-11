
import React, { useEffect, useState } from "react";
import API from "../lib/api";

export default function Dashboard() {
  const [balances, setBalances] = useState<any[]>([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    (async () => {
      try {
        const res = await API.get("/reports/balances", { headers: { Authorization: token ? `Bearer ${token}` : "" }});
        setBalances(res.data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [token]);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {balances.map(b => (
          <div key={b.clientId} className="p-4 bg-white rounded shadow">
            <div className="font-semibold">{b.clientName}</div>
            <div className="text-lg">R$ {b.balance.toFixed(2)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
