/**
 * Shared accounting types for the business management applications.
 *
 * The model is intentionally single-entry with inventory at a moving average
 * cost: it is enough for purchase/sale/expense/income tracking and keeps the
 * arithmetic auditable. It is not a full double-entry ledger; the Reports page
 * labels it as basic accounting and shows the assumptions.
 */

export type PartyType = 'supplier' | 'customer';

export interface Party {
  id: string;
  name: string;
  type: PartyType;
  phone?: string;
  address?: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  /** Base unit, e.g. "kg", "bag", "litre". */
  unit: string;
  openingQty: number;
  openingRate: number;
}

export type TransactionType = 'purchase' | 'sale' | 'expense' | 'income' | 'payment';

export interface TxLine {
  id: string;
  itemId: string;
  qty: number;
  unitPrice: number;
}

export type PaymentStatus = 'paid' | 'unpaid' | 'partial';

export interface Transaction {
  id: string;
  type: TransactionType;
  /** YYYY-MM-DD. */
  date: string;
  description: string;
  partyId?: string;
  /** Used by purchase/sale; required when lines are absent. */
  amount?: number;
  lines?: TxLine[];
  paymentStatus?: PaymentStatus;
  paymentMethod?: string;
  /** Free-text reference, e.g. a vehicle or voucher number. */
  note?: string;
  createdAt: string;
}

export interface AppState {
  version: 2;
  items: InventoryItem[];
  parties: Party[];
  transactions: Transaction[];
  vehicles: Vehicle[];
  fuelUsage: FuelUsageRecord[];
  /** Opening cash/bank balance at the start of the record. */
  cashOpening: number;
  /** Owner's capital introduced at the start. */
  capital: number;
}

export interface Vehicle {
  id: string;
  name: string;
  plate?: string;
  tankCapacityLitres: number;
}

export interface FuelUsageRecord {
  id: string;
  vehicleId: string;
  date: string;
  startOdometer: number;
  endOdometer: number;
  litresActual: number;
  litresEstimated: number;
  note?: string;
  createdAt: string;
}

export function createEmptyState(): AppState {
  return {
    version: 2,
    items: [],
    parties: [],
    transactions: [],
    vehicles: [],
    fuelUsage: [],
    cashOpening: 0,
    capital: 0,
  };
}
