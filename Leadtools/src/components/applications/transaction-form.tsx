'use client';

import * as React from 'react';
import type { InventoryItem, Party, PaymentStatus, Transaction } from '@/lib/accounting/types';

type Props = {
  mode: 'purchase' | 'sale' | 'expense' | 'income' | 'payment';
  items: InventoryItem[];
  parties: Party[];
  unit: string;
  currency: string;
  defaultDate: string;
  referenceLabel?: string;
  onSubmit: (transaction: Transaction) => void;
};

function id(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return `id_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

function money(value: number, currency: string): string {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(value);
}

export function TransactionForm({
  mode,
  items,
  parties,
  unit,
  currency,
  defaultDate,
  referenceLabel,
  onSubmit,
}: Props) {
  const [date, setDate] = React.useState(defaultDate);
  const [partyId, setPartyId] = React.useState('');
  const [itemId, setItemId] = React.useState('');
  const [qty, setQty] = React.useState('1');
  const [rate, setRate] = React.useState('0');
  const [amount, setAmount] = React.useState('0');
  const [status, setStatus] = React.useState<PaymentStatus>('paid');
  const [method, setMethod] = React.useState('cash');
  const [note, setNote] = React.useState('');
  const [error, setError] = React.useState('');

  const isMovement = mode === 'purchase' || mode === 'sale';
  const selectedItem = items.find((item) => item.id === itemId);
  const selectedParty = parties.find((party) => party.id === partyId);
  const computed = isMovement ? Number(qty) * Number(rate) : Number(amount);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!date) {
      setError('Choose a date.');
      return;
    }
    if (isMovement) {
      if (!selectedItem) {
        setError('Choose an item.');
        return;
      }
      if (!selectedParty) {
        setError('Choose a supplier or customer.');
        return;
      }
      if (!(Number(qty) > 0)) {
        setError('Quantity must be greater than zero.');
        return;
      }
      if (!(Number(rate) >= 0)) {
        setError('Rate cannot be negative.');
        return;
      }
    } else if (!(Number(amount) > 0)) {
      setError('Amount must be greater than zero.');
      return;
    }

    if (mode === 'payment' && !selectedParty) {
      setError('Choose a party for the payment.');
      return;
    }

    const transaction: Transaction = {
      id: id(),
      type: mode,
      date,
      description: isMovement
        ? `${selectedItem!.name} — ${Number(qty)} ${unit} @ ${money(Number(rate), currency)}`
        : mode === 'payment'
          ? `Payment to/from ${selectedParty?.name ?? 'party'}`
          : note.trim() || (mode === 'expense' ? 'Expense' : 'Other income'),
      partyId: isMovement || mode === 'payment' ? partyId || undefined : undefined,
      lines: isMovement
        ? [{ id: id(), itemId: selectedItem!.id, qty: Number(qty), unitPrice: Number(rate) }]
        : undefined,
      amount: isMovement ? undefined : round2(Number(amount)),
      paymentStatus: isMovement ? status : undefined,
      paymentMethod: method,
      note: note.trim() || undefined,
      createdAt: new Date().toISOString(),
    };

    onSubmit(transaction);
    setQty('1');
    setRate('0');
    setAmount('0');
    setNote('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Date
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            required
          />
        </label>

        {isMovement || mode === 'payment' ? (
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            {mode === 'payment' ? 'Party' : mode === 'purchase' ? 'Supplier' : 'Customer'}
            <select
              value={partyId}
              onChange={(event) => setPartyId(event.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              required
            >
              <option value="">Select party</option>
              {parties
                .filter((party) => mode !== 'purchase' || party.type === 'supplier')
                .filter((party) => mode !== 'sale' || party.type === 'customer')
                .map((party) => (
                  <option key={party.id} value={party.id}>
                    {party.name}
                  </option>
                ))}
            </select>
          </label>
        ) : null}

        {isMovement ? (
          <>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              {mode === 'purchase' ? 'Item' : 'Item'}
              <select
                value={itemId}
                onChange={(event) => setItemId(event.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                required
              >
                <option value="">Select item</option>
                {items.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
            <div className="grid grid-cols-2 gap-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Quantity ({unit})
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={qty}
                  onChange={(event) => setQty(event.target.value)}
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                  required
                />
              </label>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Rate ({currency})
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={rate}
                  onChange={(event) => setRate(event.target.value)}
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                  required
                />
              </label>
            </div>
          </>
        ) : (
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            {mode === 'payment' ? 'Amount' : mode === 'expense' ? 'Expense amount' : 'Income amount'} ({currency})
            <input
              type="number"
              min="0"
              step="any"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              required
            />
          </label>
        )}

        {isMovement && (
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Payment status
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value as PaymentStatus)}
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              <option value="paid">Paid</option>
              <option value="unpaid">Unpaid</option>
            </select>
          </label>
        )}

        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Method
          <select
            value={method}
            onChange={(event) => setMethod(event.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          >
            <option value="cash">Cash</option>
            <option value="bank">Bank</option>
            <option value="easypaisa">Easypaisa / JazzCash</option>
            <option value="other">Other</option>
          </select>
        </label>

        {(referenceLabel || mode === 'expense' || mode === 'income') && (
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            {referenceLabel ?? 'Note'}
            <input
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder={referenceLabel ?? 'e.g. fuel or utility note'}
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </label>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4 rounded-lg bg-gray-50 px-4 py-3 dark:bg-gray-900/60">
        <span className="text-sm text-gray-600 dark:text-gray-400">Total</span>
        <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {money(Number.isFinite(computed) ? computed : 0, currency)}
        </span>
        <button
          type="submit"
          className="ml-auto rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Add {mode === 'payment' ? 'payment' : mode === 'expense' ? 'expense' : mode === 'income' ? 'income' : mode === 'purchase' ? 'purchase' : 'sale'}
        </button>
      </div>

      {error && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </p>
      )}
    </form>
  );
}

export function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}
