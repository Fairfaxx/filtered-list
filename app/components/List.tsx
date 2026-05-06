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
  // Agrupación y ordenamiento
  // Agregá un dropdown para agrupar las transacciones por category o por status

  // Agregá un selector para ordenar por amount (asc/desc) o por date (más reciente/más antiguo)

  // Mostrá subtotales por cada grupo

  const [showDropdown, setShowDropdown] = useState('');

  const [filter, setFilter] = useState<
    'all' | 'approved' | 'pending' | 'declined'
  >('all');

  const [categryFilter, setCategoryFilter] = useState<
    'All' | 'Software' | 'Office' | 'Travel'
  >('All');

  const [sortBy, setSortBy] = useState<{
    field: 'amount' | 'date';
    order: 'asc' | 'desc';
  }>({
    field: 'amount',
    order: 'asc',
  });

  const sortTransactions = (transactionsToSort: Transaction[]) => {
    return [...transactionsToSort].sort((a, b) => {
      if (sortBy.field === 'amount') {
        return sortBy.order === 'asc'
          ? a.amount - b.amount
          : b.amount - a.amount;
      } else {
        return sortBy.order === 'asc'
          ? a.date.localeCompare(b.date)
          : b.date.localeCompare(a.date);
      }
    });
  };

  const sortedTransactions = sortTransactions(transactions);

  const filteredTransactions =
    filter === 'all'
      ? sortedTransactions
      : filter === 'approved'
        ? sortedTransactions.filter((t) => t.status === 'approved')
        : filter === 'declined'
          ? sortedTransactions.filter((t) => t.status === 'declined')
          : filter === 'pending'
            ? sortedTransactions.filter((t) => t.status === 'pending')
            : [];

  const totalAmount = filteredTransactions.reduce(
    (acc, currentValue) => acc + currentValue.amount,
    0,
  );

  const filteredCategories =
    categryFilter === 'All'
      ? sortedTransactions
      : categryFilter === 'Office'
        ? sortedTransactions.filter((t) => t.category === 'Office')
        : categryFilter === 'Software'
          ? sortedTransactions.filter((t) => t.category === 'Software')
          : categryFilter === 'Travel'
            ? sortedTransactions.filter((t) => t.category === 'Travel')
            : [];

  const categoriesAmount = filteredCategories.reduce(
    (acc, currentValue) => acc + currentValue.amount,
    0,
  );

  return (
    <div className="w-100">
      <div>
        <button
          className="mr-2.5 border p-2 rounded-xl"
          onClick={() => setShowDropdown('category')}
        >
          Categories
        </button>
        <button
          className="mr-2.5 border p-2 rounded-xl"
          onClick={() => setShowDropdown('status')}
        >
          Status
        </button>
      </div>
      <div className="my-5.5">
        <select
          onChange={(e) => {
            const [field, order] = e.target.value.split('-');
            setSortBy({
              field: field as 'amount' | 'date',
              order: order as 'asc' | 'desc',
            });
          }}
        >
          <option value="amount-asc">Amount: Low to High</option>
          <option value="amount-desc">Amount: High to Low</option>
          <option value="date-asc">Date: Oldest to Newest</option>
          <option value="date-desc">Date: Newest to Oldest</option>
        </select>
      </div>
      {showDropdown === 'status' && (
        <>
          <button
            className="mr-2.5 border p-2 rounded-xl"
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            className="mr-2.5 border p-2 rounded-xl"
            onClick={() => setFilter('approved')}
          >
            Approved
          </button>
          <button
            className="mr-2.5 border p-2 rounded-xl"
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
          <button
            className="mr-2.5 border p-2 rounded-xl"
            onClick={() => setFilter('declined')}
          >
            Declined
          </button>

          <ul className="mt-3.5">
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
        </>
      )}
      {showDropdown === 'category' && (
        <>
          <button
            className="mr-2.5 border p-2 rounded-xl"
            onClick={() => setCategoryFilter('All')}
          >
            All
          </button>
          <button
            className="mr-2.5 border p-2 rounded-xl"
            onClick={() => setCategoryFilter('Office')}
          >
            Office
          </button>
          <button
            className="mr-2.5 border p-2 rounded-xl"
            onClick={() => setCategoryFilter('Software')}
          >
            Software
          </button>
          <button
            className="mr-2.5 border p-2 rounded-xl"
            onClick={() => setCategoryFilter('Travel')}
          >
            Travel
          </button>

          <ul className="mt-3.5">
            {filteredCategories.map((t) => {
              const { id, merchant, amount, category, status } = t;
              return (
                <li key={id}>
                  {merchant} - ${amount} - {category} - {status}
                </li>
              );
            })}
          </ul>
          <h4>Total amount: {categoriesAmount}</h4>
        </>
      )}
    </div>
  );
};

export default List;
