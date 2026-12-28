# Diesel Management

Route: `/applications/diesel-management`

## What it does

- Record diesel purchases from suppliers with litres, rate and paid/unpaid status.
- Record sales/deliveries to customers with the same controls.
- Track diesel stock in litres with moving-average valuation and cost of goods sold.
- Maintain supplier and customer registers with live receivable/payable balances.
- Record expenses, other income and payments that settle a party balance once.
- Show a dashboard, recent transactions, profit and loss, a basic balance sheet and party ledgers.
- Filter the full transaction history by search, type and date range, then export that filtered set to CSV.
- Record a physical count per inventory item and see quantity/value variance against system stock.
- Export the P&L and balance sheet to CSV; print any page.
- Printable statements (P&L, balance sheet, party ledgers, stock reconciliation, vehicle fuel usage) with print/Save as PDF and direct PDF download.
- Printable vouchers for any transaction, including line items for purchases/sales.

## Diesel-specific behaviour

- The default unit is litre. Demo data starts with High Speed Diesel and an opening quantity/rate.
- The optional reference field is labelled "Vehicle / tank" for delivery or tank references.
- Vehicles and fuel-usage records live in the Vehicles tab. Each entry stores start/end odometer, actual litres and a separate estimated-litres figure. The vehicle-wise report shows distance, actual, estimated, variance and km/L for both bases.
- Estimated consumption is not mixed with recorded stock: fuel-usage records never change inventory or purchase/sale figures. Stock reconciliation remains a separate physical-count check.

## Data and privacy

All records stay in the browser's local storage under `leadtools_diesel-management_ledger_v1`. Nothing is uploaded. Clearing site data deletes the ledger; export CSV first if the data matters.

Version 1 ledgers (before vehicles) are migrated in memory to version 2 on load and saved on the next change.

## Tests

The shared accounting engine is covered by `tests/accounting.test.mts`. Run `npm test`.
