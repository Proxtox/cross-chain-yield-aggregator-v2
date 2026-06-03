"use client";

import { useState } from 'react';

export default function YieldAggregator() {
  const [chain, setChain] = useState('Base');
  const [amount, setAmount] = useState('');

  const handleDeposit = () => {
    alert(`Depositing ${amount} into yield on ${chain} (demo)`);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-8 border rounded-3xl">
      <h1 className="text-3xl font-bold mb-8 text-center">Cross-Chain Yield Aggregator</h1>

      <div className="space-y-4">
        <select value={chain} onChange={(e) => setChain(e.target.value)} className="w-full p-4 border rounded-2xl">
          <option>Base</option>
          <option>Arc</option>
          <option>Solana</option>
        </select>
        <input type="text" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full p-4 border rounded-2xl" placeholder="Amount" />
        <button onClick={handleDeposit} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl text-lg font-semibold">
          Deposit & Earn Yield
        </button>
      </div>
    </div>
  );
}