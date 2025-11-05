import React, { useState } from 'react';
import './App.css'; 

function BudgetCalculator() {
  const [income, setIncome] = useState('');
  const [rent, setRent] = useState('');
  const [food, setFood] = useState('');
  const [transport, setTransport] = useState('');
  const [others, setOthers] = useState('');
  const [balance, setBalance] = useState(null);
  const [message, setMessage] = useState('');
  const [color, setColor] = useState('');

  const handleCalculate = () => {
    const fields = { income, rent, food, transport, others };

    // Validation
    for (const [key, value] of Object.entries(fields)) {
      if (value === '' || isNaN(value) || Number(value) < 0) {
        alert(`Please enter a valid positive number for ${key}`);
        return;
      }
    }

    const totalExpenses =
      Number(rent) + Number(food) + Number(transport) + Number(others);
    const remainingBalance = Number(income) - totalExpenses;

    setBalance(remainingBalance);

    if (remainingBalance < 0) {
      setMessage('You are overspending!');
      setColor('red');
    } else {
      setMessage('Good job managing your expenses!');
      setColor('green');
    }
  };

  return (
    <div className="calculator-container">
      <h2>Budget Calculator</h2>
      <input
        type="number"
        placeholder="Monthly Income"
        value={income}
        onChange={(e) => setIncome(e.target.value)}
      />
      <input
        type="number"
        placeholder="Rent/EMI"
        value={rent}
        onChange={(e) => setRent(e.target.value)}
      />
      <input
        type="number"
        placeholder="Food Expenses"
        value={food}
        onChange={(e) => setFood(e.target.value)}
      />
      <input
        type="number"
        placeholder="Transport Expenses"
        value={transport}
        onChange={(e) => setTransport(e.target.value)}
      />
      <input
        type="number"
        placeholder="Other Expenses"
        value={others}
        onChange={(e) => setOthers(e.target.value)}
      />
      <button onClick={handleCalculate}>Calculate Balance</button>

      {balance !== null && (
        <div style={{ color: color, marginTop: '10px' }}>
          <strong>Remaining Balance: ₹{balance}</strong>
          <p>{message}</p>
        </div>
      )}
    </div>
  );
}

export default BudgetCalculator;
