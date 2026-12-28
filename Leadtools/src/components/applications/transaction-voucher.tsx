'use client';

import * as React from 'react';
import { lineAmount, transactionAmount } from '@/lib/accounting/engine';
import { downloadTablePdf } from '@/lib/accounting/pdf';
import type { InventoryItem, Party, Transaction, TransactionType } from '@/lib/accounting/types';

const TYPE_LABEL: Record<TransactionType, string> = {
  purchase: 'Purchase',
  sale: 'Sale',
  expense: 'Expense',
  income: 'Income',
  payment: 'Payment',
};

function money(value: number, currency: string): string {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);
}

export function TransactionVoucher({
  transaction,
  items,
  parties,
  currency,
  onClose,
}: {
  transaction: Transaction;
  items: InventoryItem[];
  parties: Party[];
  currency: string;
  onClose: () => void;
}) {
  const itemName = (itemId: string) => items.find((item) => item.id === itemId)?.name ?? 'Item';
  const party = parties.find((entry) => entry.id === transaction.partyId);
  const lines = transaction.lines ?? [];
  const amount = transactionAmount(transaction);
  const rows =
    lines.length > 0
      ? lines.map((line) => [
          itemName(line.itemId),
          String(line.qty),
          money(line.unitPrice, currency),
          money(lineAmount(line), currency),
        ])
      : [
          ['—', '—', money(amount, currency), money(amount, currency)],
        ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 p-4">
      <div className="mx-auto w-full max-w-2xl rounded-xl bg-white p-5 shadow-xl dark:bg-gray-950">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Voucher</h2>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-900"
            >
              Print
            </button>
            <button
              type="button"
              onClick={() =>
                downloadTablePdf({
                  title: `Voucher — ${TYPE_LABEL[transaction.type]}`,
                  subtitle: `${transaction.date} · ${transaction.description}`,
                  headers: ['Item', 'Qty', 'Rate', 'Amount'],
                  rows,
                  columnFractions: [0.45, 0.15, 0.2, 0.2],
                  footnote: `Party: ${party?.name ?? '—'} · Total: ${money(amount, currency)}${
                    transaction.paymentStatus ? ` · ${transaction.paymentStatus}` : ''
                  }`,
                  fileName: `voucher-${transaction.id}.pdf`,
                })
              }
              className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Download PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-900"
            >
              Close
            </button>
          </div>
        </div>

        <div id="printable-voucher" className="rounded-lg border border-gray-300 bg-white p-5 text-gray-900">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-xl font-bold">Voucher — {TYPE_LABEL[transaction.type]}</h3>
              <p className="text-sm text-gray-600">{transaction.date}</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-semibold">{money(amount, currency)}</p>
              <p className="text-xs text-gray-600">{transaction.paymentStatus ?? '—'}</p>
            </div>
          </div>

          <div className="mt-4 space-y-1 text-sm">
            <p>
              <strong>Description:</strong> {transaction.description}
            </p>
            <p>
              <strong>Party:</strong> {party?.name ?? '—'}
            </p>
            {transaction.note && (
              <p>
                <strong>Note:</strong> {transaction.note}
              </p>
            )}
            {transaction.paymentMethod && (
              <p>
                <strong>Method:</strong> {transaction.paymentMethod}
              </p>
            )}
          </div>

          <table className="mt-4 w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-gray-400">
                <th className="px-2 py-2">Item</th>
                <th className="px-2 py-2">Qty</th>
                <th className="px-2 py-2">Rate</th>
                <th className="px-2 py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index} className="border-b border-gray-200">
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="px-2 py-2">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-3 text-right font-semibold">Total: {money(amount, currency)}</p>
          <p className="mt-4 text-xs text-gray-500">Generated by LeadTools · browser-local voucher</p>
        </div>
      </div>
    </div>
  );
}
