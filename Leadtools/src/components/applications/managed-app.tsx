'use client';

import * as React from 'react';
import {
  computePartyBalances,
  computeStock,
  computeSummary,
  computeVehicleUsage,
  filterByRange,
  latestTransactions,
  reconcileStock,
  transactionAmount,
  type DateRange,
} from '@/lib/accounting/engine';
import {
  createEmptyState,
  type AppState,
  type FuelUsageRecord,
  type InventoryItem,
  type Party,
  type Transaction,
  type TransactionType,
  type Vehicle,
} from '@/lib/accounting/types';
import { clearState, loadState, saveState, storageKeyFor } from '@/lib/accounting/storage';
import { downloadTablePdf } from '@/lib/accounting/pdf';
import type { AppConfig } from '@/lib/accounting/app-config';
import { TransactionForm } from './transaction-form';
import { TransactionVoucher } from './transaction-voucher';

type Tab = 'overview' | 'purchases' | 'sales' | 'inventory' | 'parties' | 'vehicles' | 'transactions' | 'reports';

function id(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return `id_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function formatMoney(value: number, currency: string): string {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);
}

function formatQty(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

function downloadCsv(filename: string, rows: Array<Array<string | number>>): void {
  const csv = rows
    .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(','))
    .join('\n');
  const blob = new Blob([`\ufeff${csv}`], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

const TYPE_LABEL: Record<TransactionType, string> = {
  purchase: 'Purchase',
  sale: 'Sale',
  expense: 'Expense',
  income: 'Income',
  payment: 'Payment',
};

const TYPE_CLASS: Record<TransactionType, string> = {
  purchase: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
  sale: 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300',
  expense: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300',
  income: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
  payment: 'bg-gray-200 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
};

export function ManagedApp({ config }: { config: AppConfig }) {
  const storageKey = React.useMemo(() => storageKeyFor(config.appId), [config.appId]);
  const [state, setState] = React.useState<AppState>(createEmptyState);
  const [ready, setReady] = React.useState(false);
  const [tab, setTab] = React.useState<Tab>('overview');
  const [search, setSearch] = React.useState('');
  const [typeFilter, setTypeFilter] = React.useState<TransactionType | 'all'>('all');
  const [dateFrom, setDateFrom] = React.useState('');
  const [dateTo, setDateTo] = React.useState('');
  const [physicalCounts, setPhysicalCounts] = React.useState<Record<string, string>>({});
  const [statementType, setStatementType] = React.useState<
    'pl' | 'balance' | 'ledgers' | 'reconciliation' | 'vehicles'
  >('pl');
  const [voucherId, setVoucherId] = React.useState('');

  React.useEffect(() => {
    // Load once from browser storage after hydration; SSR has no localStorage.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(loadState(storageKey, createEmptyState()));
    setReady(true);
  }, [storageKey]);

  React.useEffect(() => {
    if (ready) saveState(storageKey, state);
  }, [state, ready, storageKey]);

  const summary = React.useMemo(() => computeSummary(state), [state]);
  const stock = React.useMemo(() => computeStock(state), [state]);
  const balances = React.useMemo(() => computePartyBalances(state), [state]);
  const recent = React.useMemo(() => latestTransactions(state.transactions, 8), [state.transactions]);
  const range = React.useMemo<DateRange>(
    () => ({ from: dateFrom || undefined, to: dateTo || undefined }),
    [dateFrom, dateTo]
  );
  const filteredTransactions = React.useMemo(() => {
    const term = search.trim().toLowerCase();
    return filterByRange(state.transactions, range).filter((transaction) => {
      if (typeFilter !== 'all' && transaction.type !== typeFilter) return false;
      if (!term) return true;
      return transaction.description.toLowerCase().includes(term);
    });
  }, [state.transactions, range, typeFilter, search]);
  const reconciliation = React.useMemo(() => {
    const physical: Record<string, number> = {};
    for (const [itemId, value] of Object.entries(physicalCounts)) {
      const parsed = Number(value);
      if (Number.isFinite(parsed) && parsed >= 0) physical[itemId] = parsed;
    }
    return reconcileStock(state, physical);
  }, [state, physicalCounts]);
  const vehicleUsage = React.useMemo(
    () => (config.vehicleSupport ? computeVehicleUsage(state.vehicles, state.fuelUsage) : []),
    [config.vehicleSupport, state.vehicles, state.fuelUsage]
  );

  const statement = React.useMemo(() => {
    const subtitle = `Generated ${new Date().toLocaleString()}`;
    if (statementType === 'pl') {
      return {
        title: `${config.title} — Profit and loss`,
        subtitle,
        headers: ['Line', 'Amount'],
        rows: [
          ['Revenue', formatMoney(summary.revenue, config.currency)],
          ['Cost of goods sold', formatMoney(-summary.cogs, config.currency)],
          ['Gross profit', formatMoney(summary.grossProfit, config.currency)],
          ['Expenses', formatMoney(-summary.expenses, config.currency)],
          ['Other income', formatMoney(summary.otherIncome, config.currency)],
          ['Net profit', formatMoney(summary.netProfit, config.currency)],
        ],
        columnFractions: [0.7, 0.3],
        footnote: 'Basic single-entry accounting with inventory at moving-average cost.',
      };
    }
    if (statementType === 'balance') {
      return {
        title: `${config.title} — Balance sheet`,
        subtitle,
        headers: ['Line', 'Amount'],
        rows: [
          ['Cash', formatMoney(summary.cash, config.currency)],
          ['Stock value', formatMoney(summary.stockValue, config.currency)],
          ['Receivables', formatMoney(summary.receivables, config.currency)],
          ['Total assets', formatMoney(round2(summary.cash + summary.stockValue + summary.receivables), config.currency)],
          ['Payables', formatMoney(-summary.payables, config.currency)],
          ['Capital', formatMoney(summary.capital, config.currency)],
          ['Opening stock value', formatMoney(summary.openingStockValue, config.currency)],
          ['Net profit', formatMoney(summary.netProfit, config.currency)],
          ['Total equity', formatMoney(round2(summary.capital + summary.openingStockValue + summary.netProfit), config.currency)],
          ['Balance check', formatMoney(summary.balanceCheck, config.currency)],
        ],
        columnFractions: [0.7, 0.3],
        footnote: 'Basic accounting. The balance check should read 0 for consistent data.',
      };
    }
    if (statementType === 'ledgers') {
      return {
        title: `${config.title} — Party ledgers`,
        subtitle,
        headers: ['Party', 'Type', 'Receivable', 'Payable'],
        rows: balances.map((balance) => [
          balance.name,
          balance.type,
          formatMoney(balance.receivable, config.currency),
          formatMoney(balance.payable, config.currency),
        ]),
        columnFractions: [0.4, 0.2, 0.2, 0.2],
        footnote: 'Unpaid amounts after payments. Payments reduce the relevant balance once.',
      };
    }
    if (statementType === 'reconciliation') {
      return {
        title: `${config.title} — Stock reconciliation`,
        subtitle,
        headers: ['Item', 'Expected', 'Physical', 'Variance', 'Expected value', 'Physical value', 'Variance value'],
        rows: reconciliation.map((line) => [
          line.name,
          String(line.expectedQty),
          String(line.physicalQty),
          String(line.variance),
          formatMoney(line.expectedValue, config.currency),
          formatMoney(line.physicalValue, config.currency),
          formatMoney(line.varianceValue, config.currency),
        ]),
        columnFractions: [0.26, 0.1, 0.1, 0.1, 0.16, 0.16, 0.16],
        footnote: 'Physical counts are session inputs and are not written to the ledger.',
      };
    }
    return {
      title: `${config.title} — Vehicle-wise fuel usage`,
      subtitle,
      headers: ['Vehicle', 'Records', 'Distance', 'Actual (L)', 'Estimated (L)', 'Variance (L)', 'km/L actual', 'km/L estimated'],
      rows: vehicleUsage.map((summary) => [
        summary.name,
        String(summary.records),
        String(summary.distance),
        String(summary.actualLitres),
        String(summary.estimatedLitres),
        String(summary.varianceLitres),
        String(summary.kmPerLitreActual),
        String(summary.kmPerLitreEstimated),
      ]),
      columnFractions: [0.2, 0.1, 0.12, 0.12, 0.14, 0.12, 0.16, 0.16],
      footnote: 'Actual and estimated litres are reported separately and never affect stock.',
    };
  }, [statementType, summary, balances, reconciliation, vehicleUsage, config]);

  const voucherTransaction = state.transactions.find((transaction) => transaction.id === voucherId);

  const partyName = React.useMemo(() => {
    const map = new Map<string, string>();
    for (const party of state.parties) map.set(party.id, party.name);
    return map;
  }, [state.parties]);

  const addTransaction = (transaction: Transaction) => {
    setState((current) => ({ ...current, transactions: [transaction, ...current.transactions] }));
  };

  const addItem = (input: Omit<InventoryItem, 'id'>) => {
    setState((current) => ({ ...current, items: [{ id: id(), ...input }, ...current.items] }));
  };

  const addParty = (input: Omit<Party, 'id'>) => {
    setState((current) => ({ ...current, parties: [{ id: id(), ...input }, ...current.parties] }));
  };

  const loadDemo = () => {
    const vehicles = (config.demoVehicles ?? []).map((vehicle) => ({ id: id(), ...vehicle }));
    const usage = (config.demoUsage ?? []).map((entry) => {
      const vehicle = vehicles.find((item) => item.name === entry.vehicleName);
      return {
        id: id(),
        vehicleId: vehicle?.id ?? '',
        date: entry.date,
        startOdometer: entry.startOdometer,
        endOdometer: entry.endOdometer,
        litresActual: entry.litresActual,
        litresEstimated: entry.litresEstimated,
        createdAt: new Date().toISOString(),
      };
    });
    setState({
      version: 2,
      items: config.demoItems.map((item) => ({ id: id(), name: item.name, unit: config.unit, openingQty: item.openingQty, openingRate: item.openingRate })),
      parties: config.demoParties.map((party) => ({ id: id(), name: party.name, type: party.type })),
      transactions: [],
      vehicles,
      fuelUsage: usage,
      cashOpening: 0,
      capital: 0,
    });
  };

  const addVehicle = (input: Omit<Vehicle, 'id'>) => {
    setState((current) => ({ ...current, vehicles: [{ id: id(), ...input }, ...current.vehicles] }));
  };

  const addUsage = (input: Omit<FuelUsageRecord, 'id' | 'createdAt'>) => {
    setState((current) => ({
      ...current,
      fuelUsage: [{ id: id(), createdAt: new Date().toISOString(), ...input }, ...current.fuelUsage],
    }));
  };

  const reset = () => {
    if (typeof window !== 'undefined' && !window.confirm('Delete all saved data for this application?')) return;
    clearState(storageKey);
    setState(createEmptyState());
  };

  if (!ready) {
    return <div className="py-16 text-center text-sm text-gray-500 dark:text-gray-400">Loading your data…</div>;
  }

  const exportTransactions = () => {
    downloadCsv(`${config.appId}-transactions.csv`, [
      ['Date', 'Type', 'Description', 'Party', 'Status', 'Amount'],
      ...filteredTransactions.map((transaction) => [
        transaction.date,
        TYPE_LABEL[transaction.type],
        transaction.description,
        transaction.partyId ? partyName.get(transaction.partyId) ?? 'Unknown' : '',
        transaction.paymentStatus ?? '',
        transactionAmount(transaction),
      ]),
    ]);
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
            LeadTools application
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
            {config.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-gray-600 dark:text-gray-400">{config.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={loadDemo}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-900"
          >
            Load demo data
          </button>
          <button
            type="button"
            onClick={reset}
            className="rounded-lg border border-red-300 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950/40"
          >
            Reset data
          </button>
        </div>
      </header>

      <div className="mb-6 flex flex-wrap gap-2 border-b border-gray-200 pb-3 dark:border-gray-800" role="tablist" aria-label="Application sections">
        {(
          [
            ['overview', 'Overview'],
            ['purchases', 'Purchases'],
            ['sales', 'Sales'],
            ['inventory', 'Inventory'],
            ['parties', 'Parties & ledgers'],
            ...(config.vehicleSupport ? ([['vehicles', 'Vehicles']] as Array<[Tab, string]>) : []),
            ['transactions', 'Transactions'],
            ['reports', 'Reports'],
          ] as Array<[Tab, string]>
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={tab === value}
            onClick={() => setTab(value)}
            className={`rounded-lg px-3 py-2 text-sm font-medium ${
              tab === value
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-900'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <section className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Kpi label="Cash position" value={formatMoney(summary.cash, config.currency)} hint="Opening cash plus settled movements" />
            <Kpi label="Stock value" value={formatMoney(summary.stockValue, config.currency)} hint="Moving-average cost" />
            <Kpi label="Receivable" value={formatMoney(summary.receivables, config.currency)} hint="Unpaid customer balances" />
            <Kpi label="Payable" value={formatMoney(summary.payables, config.currency)} hint="Unpaid supplier balances" />
            <Kpi label="Revenue" value={formatMoney(summary.revenue, config.currency)} hint="All sales" />
            <Kpi label="COGS" value={formatMoney(summary.cogs, config.currency)} hint="Cost of goods sold" />
            <Kpi label="Expenses" value={formatMoney(summary.expenses, config.currency)} hint="Recorded expenses" />
            <Kpi label="Net profit" value={formatMoney(summary.netProfit, config.currency)} hint="Gross profit − expenses + other income" />
          </div>

          <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
            <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-800">
              <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Recent transactions</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Latest eight entries, newest first.</p>
            </div>
            <TransactionTable transactions={recent} partyName={partyName} currency={config.currency} />
          </div>

          <p className="text-xs text-gray-500 dark:text-gray-400">
            Data is stored in this browser&apos;s local storage under the key <code>{storageKey}</code>. Clearing browser data
            deletes it; use CSV export in Reports for a backup.
          </p>
        </section>
      )}

      {tab === 'purchases' && (
        <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Record a purchase</h2>
            <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
              Add stock at the purchase price. Unpaid amounts become payables.
            </p>
            <TransactionForm
              mode="purchase"
              items={state.items}
              parties={state.parties}
              unit={config.unit}
              currency={config.currency}
              defaultDate={today()}
              referenceLabel={config.referenceLabel}
              onSubmit={addTransaction}
            />
          </div>
          <ListPane
            title="Purchase records"
            transactions={state.transactions.filter((tx) => tx.type === 'purchase')}
            partyName={partyName}
            currency={config.currency}
          />
        </section>
      )}

      {tab === 'sales' && (
        <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Record a sale</h2>
            <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
              Remove stock at its average cost. Unpaid amounts become receivables.
            </p>
            <TransactionForm
              mode="sale"
              items={state.items}
              parties={state.parties}
              unit={config.unit}
              currency={config.currency}
              defaultDate={today()}
              referenceLabel={config.referenceLabel}
              onSubmit={addTransaction}
            />
          </div>
          <ListPane
            title="Sales records"
            transactions={state.transactions.filter((tx) => tx.type === 'sale')}
            partyName={partyName}
            currency={config.currency}
          />
        </section>
      )}

      {tab === 'inventory' && (
        <section className="space-y-6">
          <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Add inventory item</h2>
            <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">Opening quantity and rate set the starting stock value.</p>
            <ItemForm onAdd={addItem} unit={config.unit} />
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-gray-50 dark:bg-gray-900">
                <tr>
                  <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Item</th>
                  <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Opening qty</th>
                  <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">In</th>
                  <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Out</th>
                  <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">COGS</th>
                  <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Closing qty</th>
                  <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Avg cost</th>
                  <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Closing value</th>
                </tr>
              </thead>
              <tbody>
                {stock.map((position) => (
                  <tr key={position.itemId} className="border-t border-gray-100 dark:border-gray-900">
                    <td className="px-4 py-3 text-gray-900 dark:text-gray-100">
                      {position.name}
                      <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">{position.unit}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{formatQty(position.openingQty)}</td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{formatQty(position.qtyIn)}</td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{formatQty(position.qtyOut)}</td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{formatMoney(position.cogs, config.currency)}</td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{formatQty(position.closingQty)}</td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{formatMoney(position.avgCost, config.currency)}</td>
                    <td className="px-4 py-3 font-medium text-gray-900 dark:text-gray-100">{formatMoney(position.closingValue, config.currency)}</td>
                  </tr>
                ))}
                {stock.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">
                      No items yet. Add an item to start tracking stock.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === 'parties' && (
        <section className="space-y-6">
          <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Add party</h2>
            <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">Suppliers owe you stock; customers owe you money after a sale.</p>
            <PartyForm onAdd={addParty} />
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-gray-50 dark:bg-gray-900">
                <tr>
                  <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Party</th>
                  <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Type</th>
                  <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Receivable</th>
                  <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Payable</th>
                </tr>
              </thead>
              <tbody>
                {balances.map((balance) => (
                  <tr key={balance.partyId} className="border-t border-gray-100 dark:border-gray-900">
                    <td className="px-4 py-3 text-gray-900 dark:text-gray-100">{balance.name}</td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{balance.type}</td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{formatMoney(balance.receivable, config.currency)}</td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{formatMoney(balance.payable, config.currency)}</td>
                  </tr>
                ))}
                {balances.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">
                      No parties yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === 'vehicles' && config.vehicleSupport && (
        <VehiclesTab
          vehicles={state.vehicles}
          usage={state.fuelUsage}
          onAddVehicle={addVehicle}
          onAddUsage={addUsage}
        />
      )}

      {tab === 'transactions' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-end gap-3 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-950">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Search
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Description or ID"
                className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            </label>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Type
              <select
                value={typeFilter}
                onChange={(event) => setTypeFilter(event.target.value as TransactionType | 'all')}
                className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              >
                <option value="all">All types</option>
                {(Object.keys(TYPE_LABEL) as TransactionType[]).map((type) => (
                  <option key={type} value={type}>
                    {TYPE_LABEL[type]}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              From
              <input
                type="date"
                value={dateFrom}
                onChange={(event) => setDateFrom(event.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            </label>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              To
              <input
                type="date"
                value={dateTo}
                onChange={(event) => setDateTo(event.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            </label>
            <button
              type="button"
              onClick={exportTransactions}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Export CSV
            </button>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-950">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Voucher
              <select
                value={voucherId}
                onChange={(event) => setVoucherId(event.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              >
                <option value="">Choose a transaction (opens a printable voucher)</option>
                {state.transactions.map((transaction) => (
                  <option key={transaction.id} value={transaction.id}>
                    {transaction.date} — {transaction.description}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
            <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-800">
              <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Transaction history</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Showing {filteredTransactions.length} of {state.transactions.length} record(s).
              </p>
            </div>
            <TransactionTable transactions={filteredTransactions} partyName={partyName} currency={config.currency} />
          </div>
          {voucherTransaction && (
            <TransactionVoucher
              transaction={voucherTransaction}
              items={state.items}
              parties={state.parties}
              currency={config.currency}
              onClose={() => setVoucherId('')}
            />
          )}
        </section>
      )}

      {tab === 'reports' && (
        <section className="space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => downloadCsv(`${config.appId}-profit-loss.csv`, [
                ['LeadTools', config.title],
                ['Generated', new Date().toISOString()],
                [],
                ['Line', 'Amount'],
                ['Revenue', summary.revenue],
                ['COGS', summary.cogs],
                ['Gross profit', summary.grossProfit],
                ['Expenses', summary.expenses],
                ['Other income', summary.otherIncome],
                ['Net profit', summary.netProfit],
              ])}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-900"
            >
              Export P&L (CSV)
            </button>
            <button
              type="button"
              onClick={() => downloadCsv(`${config.appId}-balance-sheet.csv`, [
                ['Line', 'Amount'],
                ['Cash', summary.cash],
                ['Stock value', summary.stockValue],
                ['Receivables', summary.receivables],
                ['Total assets', round2(summary.cash + summary.stockValue + summary.receivables)],
                ['Payables', summary.payables],
                ['Capital', summary.capital],
                ['Opening stock value', summary.openingStockValue],
                ['Net profit', summary.netProfit],
                ['Total equity', round2(summary.capital + summary.openingStockValue + summary.netProfit)],
                ['Balance check', summary.balanceCheck],
              ])}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-900"
            >
              Export balance sheet (CSV)
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-900"
            >
              Print page
            </button>
          </div>

          <div
            id="printable-statement"
            className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950"
          >
            <div className="flex flex-wrap items-end gap-3 border-b border-gray-200 px-5 py-4 dark:border-gray-800">
              <div className="min-w-[220px] flex-1">
                <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Printable statements</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Choose a statement, print it (browser Save as PDF) or download a PDF.
                </p>
              </div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Statement
                <select
                  value={statementType}
                  onChange={(event) =>
                    setStatementType(event.target.value as 'pl' | 'balance' | 'ledgers' | 'reconciliation' | 'vehicles')
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                >
                  <option value="pl">Profit and loss</option>
                  <option value="balance">Balance sheet</option>
                  <option value="ledgers">Party ledgers</option>
                  <option value="reconciliation">Stock reconciliation</option>
                  {config.vehicleSupport && <option value="vehicles">Vehicle fuel usage</option>}
                </select>
              </label>
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-900"
              >
                Print
              </button>
              <button
                type="button"
                onClick={() => downloadTablePdf(statement)}
                className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Download PDF
              </button>
            </div>

            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{statement.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{statement.subtitle}</p>
              <table className="mt-3 w-full text-left text-sm">
                <thead>
                  <tr>
                    {statement.headers.map((header) => (
                      <th key={header} className="border-b border-gray-300 px-3 py-2 font-medium text-gray-700 dark:border-gray-700 dark:text-gray-300">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {statement.rows.map((row, index) => (
                    <tr key={index} className="border-b border-gray-100 dark:border-gray-900">
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex} className="px-3 py-2 text-gray-800 dark:text-gray-200">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {statement.footnote && <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">{statement.footnote}</p>}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <ReportCard title="Profit and loss" rows={[
              ['Revenue', summary.revenue],
              ['Cost of goods sold', -summary.cogs],
              ['Gross profit', summary.grossProfit],
              ['Expenses', -summary.expenses],
              ['Other income', summary.otherIncome],
              ['Net profit', summary.netProfit],
            ]} currency={config.currency} />
            <ReportCard title="Balance sheet (basic accounting)" rows={[
              ['Cash', summary.cash],
              ['Stock value', summary.stockValue],
              ['Receivables', summary.receivables],
              ['Total assets', round2(summary.cash + summary.stockValue + summary.receivables)],
              ['Payables', -summary.payables],
              ['Capital', summary.capital],
              ['Opening stock value', summary.openingStockValue],
              ['Net profit', summary.netProfit],
              ['Total equity', round2(summary.capital + summary.openingStockValue + summary.netProfit)],
              ['Balance check', summary.balanceCheck],
            ]} currency={config.currency} />
          </div>

          <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
            <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-800">
              <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Party ledgers</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Unpaid amounts after payments. Payments reduce the relevant balance once.</p>
            </div>
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-gray-50 dark:bg-gray-900">
                <tr>
                  <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Party</th>
                  <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Type</th>
                  <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Receivable</th>
                  <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Payable</th>
                </tr>
              </thead>
              <tbody>
                {balances.map((balance) => (
                  <tr key={balance.partyId} className="border-t border-gray-100 dark:border-gray-900">
                    <td className="px-4 py-3 text-gray-900 dark:text-gray-100">{balance.name}</td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{balance.type}</td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{formatMoney(balance.receivable, config.currency)}</td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{formatMoney(balance.payable, config.currency)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <h2 className="mb-2 text-base font-semibold text-gray-900 dark:text-gray-100">Stock reconciliation</h2>
            <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
              Enter the physical count for each item. Variance = physical − system stock, valued at the moving-average cost.
            </p>
            {stock.length === 0 ? (
              <p className="text-sm text-gray-500 dark:text-gray-400">No inventory items to reconcile.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[980px] text-left text-sm">
                  <thead className="bg-gray-50 dark:bg-gray-900">
                    <tr>
                      <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Item</th>
                      <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Expected</th>
                      <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Physical count</th>
                      <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Variance</th>
                      <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Avg cost</th>
                      <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Expected value</th>
                      <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Physical value</th>
                      <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Variance value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reconciliation.map((line) => (
                      <tr key={line.itemId} className="border-t border-gray-100 dark:border-gray-900">
                        <td className="px-4 py-3 text-gray-900 dark:text-gray-100">
                          {line.name}
                          <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">{line.unit}</span>
                        </td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{formatQty(line.expectedQty)}</td>
                        <td className="px-4 py-3">
                          <input
                            type="number"
                            min="0"
                            step="any"
                            value={physicalCounts[line.itemId] ?? String(line.expectedQty)}
                            onChange={(event) =>
                              setPhysicalCounts((current) => ({ ...current, [line.itemId]: event.target.value }))
                            }
                            className="w-28 rounded-lg border border-gray-300 px-2 py-1 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                          />
                        </td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{formatQty(line.variance)}</td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{formatMoney(line.avgCost, config.currency)}</td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{formatMoney(line.expectedValue, config.currency)}</td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{formatMoney(line.physicalValue, config.currency)}</td>
                        <td className="px-4 py-3 font-medium text-gray-900 dark:text-gray-100">{formatMoney(line.varianceValue, config.currency)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t border-gray-200 font-medium dark:border-gray-800">
                      <td className="px-4 py-3 text-gray-900 dark:text-gray-100">Total</td>
                      <td className="px-4 py-3" colSpan={2} />
                      <td className="px-4 py-3 text-gray-900 dark:text-gray-100">
                        {formatQty(reconciliation.reduce((total, line) => total + line.variance, 0))}
                      </td>
                      <td colSpan={3} />
                      <td className="px-4 py-3 text-gray-900 dark:text-gray-100">
                        {formatMoney(reconciliation.reduce((total, line) => total + line.varianceValue, 0), config.currency)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}
          </div>

          {config.vehicleSupport && vehicleUsage.length > 0 && (
            <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
              <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-800">
                <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Vehicle-wise fuel usage</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">Actual and estimated litres are kept separate from stock and purchases.</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px] text-left text-sm">
                  <thead className="bg-gray-50 dark:bg-gray-900">
                    <tr>
                      <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Vehicle</th>
                      <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Records</th>
                      <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Distance</th>
                      <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Actual (L)</th>
                      <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Estimated (L)</th>
                      <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Variance (L)</th>
                      <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">km/L actual</th>
                      <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">km/L estimated</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vehicleUsage.map((summary) => (
                      <tr key={summary.vehicleId} className="border-t border-gray-100 dark:border-gray-900">
                        <td className="px-4 py-3 text-gray-900 dark:text-gray-100">
                          {summary.name}
                          {summary.plate ? <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">{summary.plate}</span> : null}
                        </td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{summary.records}</td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{summary.distance}</td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{summary.actualLitres}</td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{summary.estimatedLitres}</td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{summary.varianceLitres}</td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{summary.kmPerLitreActual}</td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{summary.kmPerLitreEstimated}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="rounded-xl border border-gray-200 bg-white p-5 text-sm text-gray-600 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-400">
            <h2 className="mb-2 text-base font-semibold text-gray-900 dark:text-gray-100">Accounting notes</h2>
            <ul className="list-disc space-y-1 pl-5">
              <li>Purchases are inventory, not an expense. Cost of goods sold is removed from stock at the moving average cost.</li>
              <li>Payments settle a party balance and change cash; they do not create revenue or expense.</li>
              <li>This is basic single-entry accounting with inventory, not a full double-trial-balance ledger. The balance check should read 0 when the data is consistent.</li>
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function VehiclesTab({
  vehicles,
  usage,
  onAddVehicle,
  onAddUsage,
}: {
  vehicles: Vehicle[];
  usage: FuelUsageRecord[];
  onAddVehicle: (input: Omit<Vehicle, 'id'>) => void;
  onAddUsage: (record: Omit<FuelUsageRecord, 'id' | 'createdAt'>) => void;
}) {
  const [vehicleName, setVehicleName] = React.useState('');
  const [plate, setPlate] = React.useState('');
  const [tank, setTank] = React.useState('200');
  const [vehicleError, setVehicleError] = React.useState('');

  const [vehicleId, setVehicleId] = React.useState('');
  const [date, setDate] = React.useState(today());
  const [startOdometer, setStartOdometer] = React.useState('0');
  const [endOdometer, setEndOdometer] = React.useState('0');
  const [actualLitres, setActualLitres] = React.useState('0');
  const [estimatedLitres, setEstimatedLitres] = React.useState('0');
  const [note, setNote] = React.useState('');
  const [usageError, setUsageError] = React.useState('');

  const summaries = computeVehicleUsage(vehicles, usage);
  const nameFor = (id: string) => vehicles.find((vehicle) => vehicle.id === id)?.name ?? 'Unknown vehicle';

  const submitVehicle = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setVehicleError('');
    if (!vehicleName.trim()) return setVehicleError('Add a vehicle name.');
    if (!(Number(tank) >= 0)) return setVehicleError('Tank capacity cannot be negative.');
    onAddVehicle({
      name: vehicleName.trim(),
      plate: plate.trim() || undefined,
      tankCapacityLitres: Number(tank),
    });
    setVehicleName('');
    setPlate('');
    setTank('200');
  };

  const submitUsage = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setUsageError('');
    if (!vehicleId) return setUsageError('Choose a vehicle.');
    const start = Number(startOdometer);
    const end = Number(endOdometer);
    if (!(end >= start)) return setUsageError('End odometer must be greater than or equal to the start odometer.');
    if (!(Number(actualLitres) >= 0) || !(Number(estimatedLitres) >= 0)) {
      return setUsageError('Litre values cannot be negative.');
    }
    onAddUsage({
      vehicleId,
      date,
      startOdometer: start,
      endOdometer: end,
      litresActual: Number(actualLitres),
      litresEstimated: Number(estimatedLitres),
      note: note.trim() || undefined,
    });
    setStartOdometer('0');
    setEndOdometer('0');
    setActualLitres('0');
    setEstimatedLitres('0');
    setNote('');
  };

  return (
    <section className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={submitVehicle} className="space-y-3 rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
          <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Add vehicle</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <input value={vehicleName} onChange={(event) => setVehicleName(event.target.value)} placeholder="Vehicle name" className="rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            <input value={plate} onChange={(event) => setPlate(event.target.value)} placeholder="Plate / registration" className="rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            <input type="number" min="0" step="any" value={tank} onChange={(event) => setTank(event.target.value)} placeholder="Tank capacity (litres)" className="rounded-lg border border-gray-300 px-3 py-2 sm:col-span-2 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          {vehicleError && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{vehicleError}</p>}
          <button type="submit" className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700">Add vehicle</button>
        </form>

        <form onSubmit={submitUsage} className="space-y-3 rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
          <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Record fuel usage</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <select value={vehicleId} onChange={(event) => setVehicleId(event.target.value)} className="rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" required>
              <option value="">Choose vehicle</option>
              {vehicles.map((vehicle) => (
                <option key={vehicle.id} value={vehicle.id}>{vehicle.name}</option>
              ))}
            </select>
            <input type="date" value={date} onChange={(event) => setDate(event.target.value)} className="rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" required />
            <input type="number" min="0" step="any" value={startOdometer} onChange={(event) => setStartOdometer(event.target.value)} placeholder="Start odometer" className="rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" required />
            <input type="number" min="0" step="any" value={endOdometer} onChange={(event) => setEndOdometer(event.target.value)} placeholder="End odometer" className="rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" required />
            <input type="number" min="0" step="any" value={actualLitres} onChange={(event) => setActualLitres(event.target.value)} placeholder="Actual litres" className="rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" required />
            <input type="number" min="0" step="any" value={estimatedLitres} onChange={(event) => setEstimatedLitres(event.target.value)} placeholder="Estimated litres" className="rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" required />
            <input value={note} onChange={(event) => setNote(event.target.value)} placeholder="Note (optional)" className="rounded-lg border border-gray-300 px-3 py-2 sm:col-span-2 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          {usageError && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{usageError}</p>}
          <button type="submit" className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700">Add usage record</button>
        </form>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr>
              <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Date</th>
              <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Vehicle</th>
              <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Odometer</th>
              <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Distance</th>
              <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Actual (L)</th>
              <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Estimated (L)</th>
              <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Variance (L)</th>
              <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Note</th>
            </tr>
          </thead>
          <tbody>
            {usage.map((record) => (
              <tr key={record.id} className="border-t border-gray-100 dark:border-gray-900">
                <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{record.date}</td>
                <td className="px-4 py-3 text-gray-900 dark:text-gray-100">{nameFor(record.vehicleId)}</td>
                <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{record.startOdometer} → {record.endOdometer}</td>
                <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{Math.max(0, record.endOdometer - record.startOdometer)}</td>
                <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{record.litresActual}</td>
                <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{record.litresEstimated}</td>
                <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{round2(record.litresActual - record.litresEstimated)}</td>
                <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{record.note ?? '—'}</td>
              </tr>
            ))}
            {usage.length === 0 && (
              <tr><td colSpan={8} className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">No fuel usage records yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
        <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Vehicle-wise summary</h2>
        <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">Actual and estimated litres are reported separately. Stock and purchase figures are never changed by these records.</p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Vehicle</th>
                <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Records</th>
                <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Distance</th>
                <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Actual (L)</th>
                <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Estimated (L)</th>
                <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Variance (L)</th>
                <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">km/L actual</th>
                <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">km/L estimated</th>
              </tr>
            </thead>
            <tbody>
              {summaries.map((summary) => (
                <tr key={summary.vehicleId} className="border-t border-gray-100 dark:border-gray-900">
                  <td className="px-4 py-3 text-gray-900 dark:text-gray-100">
                    {summary.name}
                    {summary.plate ? <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">{summary.plate}</span> : null}
                  </td>
                  <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{summary.records}</td>
                  <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{summary.distance}</td>
                  <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{summary.actualLitres}</td>
                  <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{summary.estimatedLitres}</td>
                  <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{summary.varianceLitres}</td>
                  <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{summary.kmPerLitreActual}</td>
                  <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{summary.kmPerLitreEstimated}</td>
                </tr>
              ))}
              {vehicles.length === 0 && (
                <tr><td colSpan={8} className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">No vehicles yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Kpi({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-950">
      <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">{label}</p>
      <p className="mt-2 text-xl font-semibold text-gray-900 dark:text-gray-100">{value}</p>
      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{hint}</p>
    </div>
  );
}

function TransactionTable({
  transactions,
  partyName,
  currency,
}: {
  transactions: Transaction[];
  partyName: Map<string, string>;
  currency: string;
}) {
  if (transactions.length === 0) {
    return <p className="px-5 py-8 text-center text-sm text-gray-500 dark:text-gray-400">No transactions yet.</p>;
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[820px] text-left text-sm">
        <thead className="bg-gray-50 dark:bg-gray-900">
          <tr>
            <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Date</th>
            <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Type</th>
            <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Description</th>
            <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Party</th>
            <th className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300">Status</th>
            <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-300">Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.id} className="border-t border-gray-100 dark:border-gray-900">
              <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{transaction.date}</td>
              <td className="px-4 py-3">
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${TYPE_CLASS[transaction.type]}`}>
                  {TYPE_LABEL[transaction.type]}
                </span>
              </td>
              <td className="px-4 py-3 text-gray-900 dark:text-gray-100">{transaction.description}</td>
              <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                {transaction.partyId ? partyName.get(transaction.partyId) ?? 'Unknown' : '—'}
              </td>
              <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                {transaction.paymentStatus ?? '—'}
              </td>
              <td className="px-4 py-3 text-right font-medium text-gray-900 dark:text-gray-100">
                {formatMoney(transactionAmount(transaction), currency)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ListPane({
  title,
  transactions,
  partyName,
  currency,
}: {
  title: string;
  transactions: Transaction[];
  partyName: Map<string, string>;
  currency: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
      <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-800">
        <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">{title}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">{transactions.length} record(s)</p>
      </div>
      <TransactionTable transactions={transactions} partyName={partyName} currency={currency} />
    </div>
  );
}

function ItemForm({ onAdd, unit }: { onAdd: (input: Omit<InventoryItem, 'id'>) => void; unit: string }) {
  const [name, setName] = React.useState('');
  const [qty, setQty] = React.useState('0');
  const [rate, setRate] = React.useState('0');
  const [error, setError] = React.useState('');

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) return setError('Add a name.');
    if (!(Number(qty) >= 0)) return setError('Opening quantity cannot be negative.');
    if (!(Number(rate) >= 0)) return setError('Opening rate cannot be negative.');
    onAdd({ name: name.trim(), unit, openingQty: Number(qty), openingRate: Number(rate) });
    setName('');
    setQty('0');
    setRate('0');
    setError('');
  };

  return (
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-4">
      <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Item name" className="rounded-lg border border-gray-300 px-3 py-2 sm:col-span-2 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
      <input type="number" min="0" step="any" value={qty} onChange={(event) => setQty(event.target.value)} placeholder={`Opening qty (${unit})`} className="rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
      <input type="number" min="0" step="any" value={rate} onChange={(event) => setRate(event.target.value)} placeholder="Opening rate" className="rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
      <button type="submit" className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700">Add item</button>
      {error && <p role="alert" className="text-sm text-red-600 sm:col-span-4">{error}</p>}
    </form>
  );
}

function PartyForm({ onAdd }: { onAdd: (input: Omit<Party, 'id'>) => void }) {
  const [name, setName] = React.useState('');
  const [type, setType] = React.useState<'supplier' | 'customer'>('customer');
  const [error, setError] = React.useState('');

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) return setError('Add a name.');
    onAdd({ name: name.trim(), type });
    setName('');
    setType('customer');
    setError('');
  };

  return (
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-[1fr_auto_auto_auto] sm:items-end">
      <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Party name" className="rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
      <select value={type} onChange={(event) => setType(event.target.value as 'supplier' | 'customer')} className="rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
        <option value="customer">Customer</option>
        <option value="supplier">Supplier</option>
      </select>
      <button type="submit" className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700">Add party</button>
      {error && <p role="alert" className="text-sm text-red-600 sm:col-span-3">{error}</p>}
    </form>
  );
}

function ReportCard({ title, rows, currency }: { title: string; rows: Array<[string, number]>; currency: string }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
      <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-800">
        <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">{title}</h2>
      </div>
      <table className="w-full text-left text-sm">
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label} className="border-t border-gray-100 dark:border-gray-900">
              <td className="px-5 py-2.5 text-gray-700 dark:text-gray-300">{label}</td>
              <td className={`px-5 py-2.5 text-right font-medium ${Math.abs(value) < 0.005 ? 'text-gray-500' : 'text-gray-900 dark:text-gray-100'}`}>
                {formatMoney(value, currency)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
