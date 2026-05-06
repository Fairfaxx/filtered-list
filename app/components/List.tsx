'use client';
import React, { useState } from 'react';

interface Transaction {
  id: number;
  merchant: string;
  amount: number;
  category: string;
  date: string;
  status: 'approved' | 'pending' | 'declined';
}

interface Props {
  transactions: Transaction[];
}

const List = ({ transactions }: Props) => {
  // Mostrá la lista con merchant, amount, category y status
  // Filtrá por status (All / Approved / Pending / Declined)
  // Mostrá el total de los amounts filtrados arriba de la lista

  const [filter, setFilter] = useState<
    'all' | 'approved' | 'pending' | 'declined'
  >('all');

  const filteredTransactions =
    filter === 'all'
      ? transactions
      : filter === 'approved'
        ? transactions.filter((t) => t.status === 'approved')
        : filter === 'declined'
          ? transactions.filter((t) => t.status === 'declined')
          : filter === 'pending'
            ? transactions.filter((t) => t.status === 'pending')
            : [];

  const totalAmount = filteredTransactions.reduce(
    (acc, currentValue) => acc + currentValue.amount,
    0,
  );
  return (
    <div>
      <button onClick={() => setFilter('all')}>All</button>
      <button onClick={() => setFilter('approved')}>Approved</button>
      <button onClick={() => setFilter('pending')}>Pending</button>
      <button onClick={() => setFilter('declined')}>Declined</button>
      <ul>
        {filteredTransactions.map((transaction) => {
          const { id, merchant, amount, category, status } = transaction;
          return (
            <li key={id}>
              {merchant} - ${amount} - {category} - {status}
            </li>
          );
        })}
      </ul>
      <h4>Total amount: {totalAmount}</h4>
    </div>
  );
};

export default List;
