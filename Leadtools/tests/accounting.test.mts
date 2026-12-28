import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computePartyBalances,
  computeStock,
  computeSummary,
  computeVehicleUsage,
  filterByRange,
  reconcileStock,
} from '../src/lib/accounting/engine.ts';
import { createEmptyState } from '../src/lib/accounting/types.ts';
import type { AppState } from '../src/lib/accounting/types.ts';

function state(partial: Partial<AppState>): AppState {
  const base = createEmptyState();
  return {
    ...base,
    ...partial,
    vehicles: partial.vehicles ?? base.vehicles,
    fuelUsage: partial.fuelUsage ?? base.fuelUsage,
  };
}

function item(id: string, name: string, openingQty: number, openingRate: number) {
  return { id, name, unit: 'kg', openingQty, openingRate };
}

function party(id: string, name: string, type: 'supplier' | 'customer') {
  return { id, name, type };
}

function vehicle(id: string, name: string, plate: string | undefined, tankCapacityLitres: number) {
  return { id, name, plate, tankCapacityLitres };
}

test('paid purchase increases stock and reduces cash once', () => {
  const app = state({
    items: [item('rice', 'Rice', 0, 0)],
    parties: [party('s1', 'Mill', 'supplier')],
    transactions: [
      {
        id: 't1',
        type: 'purchase',
        date: '2026-12-01',
        description: 'Rice purchase',
        partyId: 's1',
        paymentStatus: 'paid',
        lines: [{ id: 'l1', itemId: 'rice', qty: 10, unitPrice: 100 }],
        createdAt: '2026-12-01T10:00:00.000Z',
      },
    ],
  });

  const stock = computeStock(app)[0];
  assert.equal(stock.closingQty, 10);
  assert.equal(stock.closingValue, 1000);
  assert.equal(stock.avgCost, 100);

  const summary = computeSummary(app);
  assert.equal(summary.cash, -1000);
  assert.equal(summary.payables, 0);
  assert.equal(summary.balanceCheck, 0);
});

test('unpaid sale creates a receivable and reduces stock', () => {
  const app = state({
    items: [item('rice', 'Rice', 0, 0)],
    parties: [party('s1', 'Mill', 'supplier'), party('c1', 'Store', 'customer')],
    transactions: [
      {
        id: 't1',
        type: 'purchase',
        date: '2026-12-01',
        description: 'Purchase',
        partyId: 's1',
        paymentStatus: 'paid',
        lines: [{ id: 'l1', itemId: 'rice', qty: 10, unitPrice: 100 }],
        createdAt: '2026-12-01T10:00:00.000Z',
      },
      {
        id: 't2',
        type: 'sale',
        date: '2026-12-02',
        description: 'Sale',
        partyId: 'c1',
        paymentStatus: 'unpaid',
        lines: [{ id: 'l2', itemId: 'rice', qty: 4, unitPrice: 150 }],
        createdAt: '2026-12-02T10:00:00.000Z',
      },
    ],
  });

  const summary = computeSummary(app);
  assert.equal(summary.revenue, 600);
  assert.equal(summary.cogs, 400);
  assert.equal(summary.receivables, 600);
  assert.equal(summary.payables, 0);
  assert.equal(summary.cash, -1000);
  assert.equal(summary.stockValue, 600);
  assert.equal(summary.balanceCheck, 0);
});

test('payment settles a receivable once and does not change revenue', () => {
  const app = state({
    items: [item('rice', 'Rice', 0, 0)],
    parties: [party('c1', 'Store', 'customer'), party('s1', 'Mill', 'supplier')],
    transactions: [
      {
        id: 't1',
        type: 'purchase',
        date: '2026-12-01',
        description: 'Purchase',
        partyId: 's1',
        paymentStatus: 'paid',
        lines: [{ id: 'l1', itemId: 'rice', qty: 10, unitPrice: 100 }],
        createdAt: '2026-12-01T10:00:00.000Z',
      },
      {
        id: 't2',
        type: 'sale',
        date: '2026-12-02',
        description: 'Sale',
        partyId: 'c1',
        paymentStatus: 'unpaid',
        lines: [{ id: 'l2', itemId: 'rice', qty: 4, unitPrice: 150 }],
        createdAt: '2026-12-02T10:00:00.000Z',
      },
      {
        id: 't3',
        type: 'payment',
        date: '2026-12-03',
        description: 'Payment received',
        partyId: 'c1',
        amount: 600,
        createdAt: '2026-12-03T10:00:00.000Z',
      },
    ],
  });

  const summary = computeSummary(app);
  assert.equal(summary.revenue, 600);
  assert.equal(summary.cash, -400);
  assert.equal(summary.receivables, 0);
  assert.equal(summary.netProfit, 200);
  assert.equal(summary.balanceCheck, 0);

  const customer = computePartyBalances(app).find((entry) => entry.partyId === 'c1');
  assert.equal(customer?.receivable, 0);
});

test('moving average cost applies to later sales', () => {
  const app = state({
    items: [item('rice', 'Rice', 0, 0)],
    parties: [party('s1', 'Mill', 'supplier'), party('c1', 'Store', 'customer')],
    transactions: [
      {
        id: 't1',
        type: 'purchase',
        date: '2026-12-01',
        description: 'Purchase A',
        partyId: 's1',
        paymentStatus: 'paid',
        lines: [{ id: 'l1', itemId: 'rice', qty: 10, unitPrice: 100 }],
        createdAt: '2026-12-01T10:00:00.000Z',
      },
      {
        id: 't2',
        type: 'purchase',
        date: '2026-12-02',
        description: 'Purchase B',
        partyId: 's1',
        paymentStatus: 'paid',
        lines: [{ id: 'l2', itemId: 'rice', qty: 10, unitPrice: 200 }],
        createdAt: '2026-12-02T10:00:00.000Z',
      },
      {
        id: 't3',
        type: 'sale',
        date: '2026-12-03',
        description: 'Sale',
        partyId: 'c1',
        paymentStatus: 'paid',
        lines: [{ id: 'l3', itemId: 'rice', qty: 10, unitPrice: 300 }],
        createdAt: '2026-12-03T10:00:00.000Z',
      },
    ],
  });

  const stock = computeStock(app)[0];
  assert.equal(stock.qtyIn, 20);
  assert.equal(stock.qtyInValue, 3000);
  assert.equal(stock.qtyOut, 10);
  assert.equal(stock.cogs, 1500);
  assert.equal(stock.closingQty, 10);
  assert.equal(stock.avgCost, 150);
  assert.equal(stock.closingValue, 1500);

  const summary = computeSummary(app);
  assert.equal(summary.revenue, 3000);
  assert.equal(summary.cogs, 1500);
  assert.equal(summary.netProfit, 1500);
  assert.equal(summary.balanceCheck, 0);
});

test('opening stock is included in the balance check once', () => {
  const app = state({
    items: [item('rice', 'Rice', 5, 100)],
    parties: [party('c1', 'Store', 'customer')],
    transactions: [
      {
        id: 't1',
        type: 'sale',
        date: '2026-12-01',
        description: 'Sale from opening stock',
        partyId: 'c1',
        paymentStatus: 'paid',
        lines: [{ id: 'l1', itemId: 'rice', qty: 2, unitPrice: 150 }],
        createdAt: '2026-12-01T10:00:00.000Z',
      },
    ],
  });

  const summary = computeSummary(app);
  assert.equal(summary.openingStockValue, 500);
  assert.equal(summary.stockValue, 300);
  assert.equal(summary.netProfit, 100);
  assert.equal(summary.balanceCheck, 0);
});

test('expenses and income affect profit and cash but not stock', () => {
  const app = state({
    items: [item('rice', 'Rice', 0, 0)],
    parties: [party('s1', 'Mill', 'supplier'), party('c1', 'Store', 'customer')],
    transactions: [
      {
        id: 't1',
        type: 'purchase',
        date: '2026-12-01',
        description: 'Purchase',
        partyId: 's1',
        paymentStatus: 'paid',
        lines: [{ id: 'l1', itemId: 'rice', qty: 10, unitPrice: 100 }],
        createdAt: '2026-12-01T10:00:00.000Z',
      },
      {
        id: 't2',
        type: 'sale',
        date: '2026-12-02',
        description: 'Sale',
        partyId: 'c1',
        paymentStatus: 'paid',
        lines: [{ id: 'l2', itemId: 'rice', qty: 10, unitPrice: 150 }],
        createdAt: '2026-12-02T10:00:00.000Z',
      },
      {
        id: 't3',
        type: 'expense',
        date: '2026-12-03',
        description: 'Transport',
        amount: 200,
        createdAt: '2026-12-03T10:00:00.000Z',
      },
      {
        id: 't4',
        type: 'income',
        date: '2026-12-04',
        description: 'Refund',
        amount: 50,
        createdAt: '2026-12-04T10:00:00.000Z',
      },
    ],
  });

  const summary = computeSummary(app);
  assert.equal(summary.revenue, 1500);
  assert.equal(summary.cogs, 1000);
  assert.equal(summary.expenses, 200);
  assert.equal(summary.otherIncome, 50);
  assert.equal(summary.netProfit, 350);
  assert.equal(summary.cash, 350);
  assert.equal(summary.balanceCheck, 0);
});

test('date range filters inclusively', () => {
  const app = state({
    transactions: [
      {
        id: 't1',
        type: 'income',
        date: '2026-12-01',
        description: 'A',
        amount: 10,
        createdAt: '2026-12-01T00:00:00.000Z',
      },
      {
        id: 't2',
        type: 'income',
        date: '2026-12-31',
        description: 'B',
        amount: 20,
        createdAt: '2026-12-31T00:00:00.000Z',
      },
    ],
  });

  assert.equal(filterByRange(app.transactions, { from: '2026-12-01', to: '2026-12-31' }).length, 2);
  assert.equal(filterByRange(app.transactions, { from: '2026-12-02' }).length, 1);
  assert.equal(filterByRange(app.transactions, { to: '2026-12-30' }).length, 1);
});

test('stock reconciliation reports quantity and value variance', () => {
  const app = state({
    items: [item('rice', 'Rice', 10, 100)],
    parties: [party('c1', 'Store', 'customer')],
    transactions: [
      {
        id: 't1',
        type: 'sale',
        date: '2026-12-01',
        description: 'Sale',
        partyId: 'c1',
        paymentStatus: 'paid',
        lines: [{ id: 'l1', itemId: 'rice', qty: 4, unitPrice: 150 }],
        createdAt: '2026-12-01T10:00:00.000Z',
      },
    ],
  });

  const [line] = reconcileStock(app, { rice: 5 });
  assert.equal(line.expectedQty, 6);
  assert.equal(line.physicalQty, 5);
  assert.equal(line.variance, -1);
  assert.equal(line.avgCost, 100);
  assert.equal(line.expectedValue, 600);
  assert.equal(line.physicalValue, 500);
  assert.equal(line.varianceValue, -100);
});

test('vehicle usage keeps actual and estimated litres separate', () => {
  const app = state({
    vehicles: [vehicle('v1', 'Truck 1', 'LD-001', 200), vehicle('v2', 'Truck 2', undefined, 200)],
    fuelUsage: [
      {
        id: 'u1',
        vehicleId: 'v1',
        date: '2026-12-05',
        startOdometer: 10000,
        endOdometer: 10150,
        litresActual: 40,
        litresEstimated: 50,
        createdAt: '2026-12-05T10:00:00.000Z',
      },
      {
        id: 'u2',
        vehicleId: 'v1',
        date: '2026-12-06',
        startOdometer: 10150,
        endOdometer: 10260,
        litresActual: 30,
        litresEstimated: 45,
        createdAt: '2026-12-06T10:00:00.000Z',
      },
    ],
  });

  const [truck1, truck2] = computeVehicleUsage(app.vehicles, app.fuelUsage);
  assert.equal(truck1.records, 2);
  assert.equal(truck1.distance, 260);
  assert.equal(truck1.actualLitres, 70);
  assert.equal(truck1.estimatedLitres, 95);
  assert.equal(truck1.varianceLitres, -25);
  assert.equal(truck1.kmPerLitreActual, 3.71);
  assert.equal(truck1.kmPerLitreEstimated, 2.74);
  assert.equal(truck2.records, 0);
  assert.equal(truck2.distance, 0);
  assert.equal(truck2.kmPerLitreActual, 0);
});
