# Management Applications

LeadTools now includes browser-local business management applications built on one shared accounting core.

| Application | Route | Data key | Unit |
|---|---|---|---|
| Rice Management | `/applications/rice-management` | `leadtools_rice-management_ledger_v1` | kg |
| Diesel Management | `/applications/diesel-management` | `leadtools_diesel-management_ledger_v1` | litre |

Both apps run entirely in the browser. There is no account, server upload or sync: records are stored in that browser's `localStorage`. Use the Reports CSV exports for backups or moving data.

## Shared core

- `src/lib/accounting/types.ts` — parties, items, transactions and app state.
- `src/lib/accounting/engine.ts` — moving-average stock, profit and loss, balance sheet, party balances and cash.
- `src/lib/accounting/storage.ts` — safe read/write with schema validation.
- `src/components/applications/managed-app.tsx` — shell, overview, inventory, parties and reports.
- `src/components/applications/transaction-form.tsx` — purchase, sale, expense, income and payment forms.

The two applications differ only in config: unit, item label, demo data and the optional reference label (bag/challan for rice, vehicle/tank for diesel).

## Accounting rules

1. A purchase adds stock at its own price. If unpaid, it also creates a payable.
2. A sale removes stock at the current moving-average cost. If unpaid, it creates a receivable.
3. An expense reduces cash and profit. An income increases cash and profit.
4. A payment settles one party balance and changes cash once; it never creates revenue or expense.
5. Stock is valued at a moving average: purchases add at their price, sales remove at the average up to that point.
6. The Reports page shows a balance check. It should read 0 for consistent data.

This is basic single-entry accounting with inventory, not a full double-entry trial balance. That limitation is stated in the app's Reports panel.

## Modules

- Purchase records, sale records, expenses, incomes and payments.
- Stock and inventory valuation.
- Supplier and customer registers with receivable/payable balances.
- Profit and loss, basic balance sheet and cash position.
- Transactions tab: search, type filter, date range and CSV export of the filtered history.
- Reports: P&L, basic balance sheet, party ledgers and a stock reconciliation table with physical counts and variance values.
- Diesel only: Vehicles tab with vehicle records, fuel-usage entries (odometer, actual litres, estimated litres) and a vehicle-wise summary. Actual and estimated litres are never mixed into stock or purchase figures.
- CSV exports for the P&L, balance sheet and transactions (filtered).
- Printable statements (P&L, balance sheet, party ledgers, stock reconciliation, vehicle fuel usage) with browser print/Save as PDF and PDF download.
- Printable vouchers for any transaction, with the same print/PDF options.
- Printable reports through the browser print dialog.

## Tests

`tests/accounting.test.mts` covers paid/unpaid purchases and sales, payment settlement without double counting, moving-average cost, opening stock, and expenses/income. Run with:

```bash
npm test
```
