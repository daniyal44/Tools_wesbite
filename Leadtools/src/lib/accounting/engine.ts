import type {
  AppState,
  FuelUsageRecord,
  InventoryItem,
  Party,
  Transaction,
  TransactionType,
  TxLine,
  Vehicle,
} from './types';

export function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function lineAmount(line: TxLine): number {
  return round2(line.qty * line.unitPrice);
}

export function transactionAmount(tx: Transaction): number {
  if (tx.lines && tx.lines.length > 0) {
    return round2(tx.lines.reduce((total, line) => total + lineAmount(line), 0));
  }
  return round2(tx.amount ?? 0);
}

/** Stable chronological order: date, then creation time, then id. */
export function sortTransactions(transactions: Transaction[]): Transaction[] {
  return [...transactions].sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date);
    if (a.createdAt !== b.createdAt) return a.createdAt.localeCompare(b.createdAt);
    return a.id.localeCompare(b.id);
  });
}

export interface StockPosition {
  itemId: string;
  name: string;
  unit: string;
  openingQty: number;
  openingValue: number;
  qtyIn: number;
  qtyInValue: number;
  qtyOut: number;
  cogs: number;
  closingQty: number;
  /** Weighted average cost at the end of the period. */
  avgCost: number;
  closingValue: number;
}

/**
 * Moving-average inventory. Purchases add at their own price; sales remove at
 * the average cost up to that point. Every transaction is counted once.
 */
export function computeStock(state: AppState): StockPosition[] {
  const stock = new Map<string, { qty: number; value: number; name: string; unit: string }>();
  for (const item of state.items) {
    stock.set(item.id, {
      qty: item.openingQty,
      value: round2(item.openingQty * item.openingRate),
      name: item.name,
      unit: item.unit,
    });
  }

  const aggregates = new Map<string, { qtyIn: number; qtyInValue: number; qtyOut: number; cogs: number }>();
  const ensureAggregate = (id: string) => {
    if (!aggregates.has(id)) aggregates.set(id, { qtyIn: 0, qtyInValue: 0, qtyOut: 0, cogs: 0 });
    return aggregates.get(id)!;
  };

  for (const tx of sortTransactions(state.transactions)) {
    if (tx.type === 'purchase') {
      for (const line of tx.lines ?? []) {
        const entry = stock.get(line.itemId);
        if (!entry) continue;
        const amount = lineAmount(line);
        entry.qty += line.qty;
        entry.value = round2(entry.value + amount);
        const agg = ensureAggregate(line.itemId);
        agg.qtyIn += line.qty;
        agg.qtyInValue = round2(agg.qtyInValue + amount);
      }
      continue;
    }

    if (tx.type === 'sale') {
      for (const line of tx.lines ?? []) {
        const entry = stock.get(line.itemId);
        if (!entry) continue;
        const avg = entry.qty === 0 ? 0 : entry.value / entry.qty;
        const cost = round2(line.qty * avg);
        entry.qty -= line.qty;
        entry.value = round2(entry.value - cost);
        const agg = ensureAggregate(line.itemId);
        agg.qtyOut += line.qty;
        agg.cogs = round2(agg.cogs + cost);
      }
    }
  }

  return state.items.map((item: InventoryItem): StockPosition => {
    const entry = stock.get(item.id)!;
    const agg = aggregates.get(item.id) ?? { qtyIn: 0, qtyInValue: 0, qtyOut: 0, cogs: 0 };
    return {
      itemId: item.id,
      name: item.name,
      unit: item.unit,
      openingQty: item.openingQty,
      openingValue: round2(item.openingQty * item.openingRate),
      qtyIn: round2(agg.qtyIn),
      qtyInValue: round2(agg.qtyInValue),
      qtyOut: round2(agg.qtyOut),
      cogs: round2(agg.cogs),
      closingQty: round2(entry.qty),
      avgCost: entry.qty === 0 ? 0 : round2(entry.value / entry.qty),
      closingValue: round2(entry.value),
    };
  });
}

export interface PartyBalance {
  partyId: string;
  name: string;
  type: Party['type'];
  receivable: number;
  payable: number;
}

export function computePartyBalances(state: AppState): PartyBalance[] {
  const parties = new Map(state.parties.map((party) => [party.id, party]));
  const balances = new Map<string, { receivable: number; payable: number }>();
  const ensure = (id: string) => {
    if (!balances.has(id)) balances.set(id, { receivable: 0, payable: 0 });
    return balances.get(id)!;
  };

  for (const tx of sortTransactions(state.transactions)) {
    if (!tx.partyId) continue;
    if (tx.type === 'sale') {
      const amount = tx.paymentStatus === 'paid' ? 0 : transactionAmount(tx);
      ensure(tx.partyId).receivable = round2(ensure(tx.partyId).receivable + amount);
    } else if (tx.type === 'purchase') {
      const amount = tx.paymentStatus === 'paid' ? 0 : transactionAmount(tx);
      ensure(tx.partyId).payable = round2(ensure(tx.partyId).payable + amount);
    } else if (tx.type === 'payment') {
      const amount = transactionAmount(tx);
      const party = parties.get(tx.partyId);
      if (party?.type === 'customer') {
        ensure(tx.partyId).receivable = round2(Math.max(0, ensure(tx.partyId).receivable - amount));
      } else if (party?.type === 'supplier') {
        ensure(tx.partyId).payable = round2(Math.max(0, ensure(tx.partyId).payable - amount));
      }
    }
  }

  return state.parties.map((party) => {
    const balance = balances.get(party.id) ?? { receivable: 0, payable: 0 };
    return {
      partyId: party.id,
      name: party.name,
      type: party.type,
      receivable: round2(balance.receivable),
      payable: round2(balance.payable),
    };
  });
}

export interface Summary {
  revenue: number;
  cogs: number;
  grossProfit: number;
  expenses: number;
  otherIncome: number;
  netProfit: number;
  cash: number;
  stockValue: number;
  openingStockValue: number;
  receivables: number;
  payables: number;
  capital: number;
  netWorth: number;
  balanceCheck: number;
  totalPurchases: number;
  totalSales: number;
  totalExpenses: number;
  totalIncome: number;
}

export function computeSummary(state: AppState): Summary {
  const stock = computeStock(state);
  const stockValue = round2(stock.reduce((total, position) => total + position.closingValue, 0));
  const openingStockValue = round2(
    state.items.reduce((total, item) => total + round2(item.openingQty * item.openingRate), 0)
  );
  const cogs = round2(stock.reduce((total, position) => total + position.cogs, 0));

  const parties = new Map(state.parties.map((party) => [party.id, party]));
  const receivablesByParty = new Map<string, number>();
  const payablesByParty = new Map<string, number>();

  let revenue = 0;
  let expenses = 0;
  let otherIncome = 0;
  let cash = state.cashOpening;
  let totalPurchases = 0;
  let totalSales = 0;
  let totalExpenses = 0;
  let totalIncome = 0;

  const addReceivable = (id: string | undefined, amount: number) => {
    if (!id) return;
    const party = parties.get(id);
    if (!party || party.type !== 'customer') return;
    receivablesByParty.set(id, round2((receivablesByParty.get(id) ?? 0) + amount));
  };

  const addPayable = (id: string | undefined, amount: number) => {
    if (!id) return;
    const party = parties.get(id);
    if (!party || party.type !== 'supplier') return;
    payablesByParty.set(id, round2((payablesByParty.get(id) ?? 0) + amount));
  };

  for (const tx of sortTransactions(state.transactions)) {
    const amount = transactionAmount(tx);
    switch (tx.type) {
      case 'sale': {
        totalSales = round2(totalSales + amount);
        revenue = round2(revenue + amount);
        if (tx.paymentStatus === 'paid') cash = round2(cash + amount);
        else addReceivable(tx.partyId, amount);
        break;
      }
      case 'purchase': {
        totalPurchases = round2(totalPurchases + amount);
        if (tx.paymentStatus === 'paid') cash = round2(cash - amount);
        else addPayable(tx.partyId, amount);
        break;
      }
      case 'expense': {
        totalExpenses = round2(totalExpenses + amount);
        expenses = round2(expenses + amount);
        cash = round2(cash - amount);
        break;
      }
      case 'income': {
        totalIncome = round2(totalIncome + amount);
        otherIncome = round2(otherIncome + amount);
        cash = round2(cash + amount);
        break;
      }
      case 'payment': {
        if (!tx.partyId) break;
        const party = parties.get(tx.partyId);
        if (!party) break;
        if (party.type === 'customer') {
          cash = round2(cash + amount);
          addReceivable(tx.partyId, -amount);
        } else {
          cash = round2(cash - amount);
          addPayable(tx.partyId, -amount);
        }
        break;
      }
      default:
        break;
    }
  }

  const receivables = round2(
    [...receivablesByParty.values()].reduce((total, value) => total + value, 0)
  );
  const payables = round2([...payablesByParty.values()].reduce((total, value) => total + value, 0));
  const grossProfit = round2(revenue - cogs);
  const netProfit = round2(grossProfit - expenses + otherIncome);
  const netWorth = round2(cash + stockValue + receivables - payables + state.capital);
  const equity = round2(state.capital + openingStockValue + netProfit);
  const balanceCheck = round2(cash + stockValue + receivables - payables - equity);

  return {
    revenue,
    cogs,
    grossProfit,
    expenses,
    otherIncome,
    netProfit,
    cash,
    stockValue,
    openingStockValue,
    receivables,
    payables,
    capital: state.capital,
    netWorth,
    balanceCheck,
    totalPurchases,
    totalSales,
    totalExpenses: expenses,
    totalIncome: otherIncome,
  };
}

export function filterTransactions(
  transactions: Transaction[],
  type?: TransactionType | 'all',
  query = ''
): Transaction[] {
  const term = query.trim().toLowerCase();
  return sortTransactions(transactions).filter((tx) => {
    if (type && type !== 'all' && tx.type !== type) return false;
    if (!term) return true;
    return tx.description.toLowerCase().includes(term) || tx.id.toLowerCase().includes(term);
  });
}

export function latestTransactions(transactions: Transaction[], limit = 8): Transaction[] {
  return sortTransactions(transactions).slice(-limit).reverse();
}

export function sumAmounts(transactions: Transaction[], type: TransactionType): number {
  return round2(
    transactions
      .filter((tx) => tx.type === type)
      .reduce((total, tx) => total + transactionAmount(tx), 0)
  );
}

export interface DateRange {
  from?: string;
  to?: string;
}

export function filterByRange(
  transactions: Transaction[],
  range: DateRange
): Transaction[] {
  return sortTransactions(transactions).filter((tx) => {
    if (range.from && tx.date < range.from) return false;
    if (range.to && tx.date > range.to) return false;
    return true;
  });
}

export interface ReconciliationLine {
  itemId: string;
  name: string;
  unit: string;
  expectedQty: number;
  physicalQty: number;
  variance: number;
  avgCost: number;
  expectedValue: number;
  physicalValue: number;
  varianceValue: number;
}

/**
 * Compare system stock with a physical count. Values use the moving-average
 * cost, so a variance shows both quantity and money impact.
 */
export function reconcileStock(
  state: AppState,
  physicalQuantities: Record<string, number>
): ReconciliationLine[] {
  const stock = computeStock(state);
  return stock.map((position) => {
    const physical = round2(physicalQuantities[position.itemId] ?? position.closingQty);
    const variance = round2(physical - position.closingQty);
    const physicalValue = round2(physical * position.avgCost);
    return {
      itemId: position.itemId,
      name: position.name,
      unit: position.unit,
      expectedQty: position.closingQty,
      physicalQty: physical,
      variance,
      avgCost: position.avgCost,
      expectedValue: position.closingValue,
      physicalValue,
      varianceValue: round2(physicalValue - position.closingValue),
    };
  });
}

export interface VehicleUsageSummary {
  vehicleId: string;
  name: string;
  plate?: string;
  records: number;
  distance: number;
  actualLitres: number;
  estimatedLitres: number;
  varianceLitres: number;
  kmPerLitreActual: number;
  kmPerLitreEstimated: number;
}

/**
 * Vehicle-wise fuel usage. Actual litres come from recorded entries; estimated
 * litres are a separate input (e.g. distance divided by an assumed mileage).
 * The two are never mixed into stock or purchase figures.
 */
export function computeVehicleUsage(
  vehicles: Vehicle[],
  fuelUsage: FuelUsageRecord[]
): VehicleUsageSummary[] {
  const aggregates = new Map<string, { count: number; distance: number; actual: number; estimated: number }>();

  for (const record of fuelUsage) {
    const distance = Math.max(0, record.endOdometer - record.startOdometer);
    const current = aggregates.get(record.vehicleId) ?? { count: 0, distance: 0, actual: 0, estimated: 0 };
    aggregates.set(record.vehicleId, {
      count: current.count + 1,
      distance: round2(current.distance + distance),
      actual: round2(current.actual + record.litresActual),
      estimated: round2(current.estimated + record.litresEstimated),
    });
  }

  return vehicles.map((vehicle) => {
    const aggregate = aggregates.get(vehicle.id) ?? { count: 0, distance: 0, actual: 0, estimated: 0 };
    return {
      vehicleId: vehicle.id,
      name: vehicle.name,
      plate: vehicle.plate,
      records: aggregate.count,
      distance: aggregate.distance,
      actualLitres: aggregate.actual,
      estimatedLitres: aggregate.estimated,
      varianceLitres: round2(aggregate.actual - aggregate.estimated),
      kmPerLitreActual: aggregate.actual === 0 ? 0 : round2(aggregate.distance / aggregate.actual),
      kmPerLitreEstimated:
        aggregate.estimated === 0 ? 0 : round2(aggregate.distance / aggregate.estimated),
    };
  });
}
