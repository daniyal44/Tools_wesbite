# Rice Management

Route: `/applications/rice-management`

## What it does

- Record rice purchases from suppliers with quantity, rate and paid/unpaid status.
- Record sales to customers with the same controls.
- Track stock in kg with moving-average valuation and cost of goods sold.
- Maintain supplier and customer registers with live receivable/payable balances.
- Record expenses and other income, plus payments that settle a party balance once.
- Show a dashboard, recent transactions, profit and loss, a basic balance sheet and party ledgers.
- Filter the full transaction history by search, type and date range, then export that filtered set to CSV.
- Record a physical count per inventory item and see quantity/value variance against system stock.
- Export the P&L and balance sheet to CSV; print any page.
- Printable statements (P&L, balance sheet, party ledgers, stock reconciliation) with print/Save as PDF and direct PDF download.
- Printable vouchers for any transaction, including line items for purchases/sales.

## Rice-specific behaviour

- The default unit is kg. Demo data includes Basmati Rice and Rice Bran with opening quantities and rates.
- The optional reference field is labelled "Bag / challan" so a purchase or sale can carry a local reference.
- Bag and unit calculations are intentionally left to the entry: the app records the quantity and rate actually used. If you enter 50 kg bags, either convert to kg before saving or use a separate bag item with its own unit.

## Data and privacy

All records stay in the browser's local storage under `leadtools_rice-management_ledger_v1`. Nothing is uploaded. Clearing site data deletes the ledger; export CSV first if the data matters.

## Tests

The shared accounting engine is covered by `tests/accounting.test.mts` (purchase/sale flow, receivables, payments without double counting, moving average, opening stock, expenses/income). Run `npm test`.
