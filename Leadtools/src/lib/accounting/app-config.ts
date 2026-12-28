export interface AppConfig {
  appId: string;
  title: string;
  description: string;
  /** Base unit for quantities, e.g. "kg" or "litre". */
  unit: string;
  itemLabel: string;
  currency: string;
  demoItems: Array<{ name: string; openingQty: number; openingRate: number }>;
  demoParties: Array<{ name: string; type: 'supplier' | 'customer' }>;
  /** Optional extra label shown on transaction notes, e.g. a vehicle or tank. */
    referenceLabel?: string;
    /** When true, show the vehicle/fuel-usage module. */
    vehicleSupport?: boolean;
    demoVehicles?: Array<{ name: string; plate?: string; tankCapacityLitres: number }>;
    demoUsage?: Array<{
      vehicleName: string;
      date: string;
      startOdometer: number;
      endOdometer: number;
      litresActual: number;
      litresEstimated: number;
    }>;
  }

export const riceConfig: AppConfig = {
  appId: 'rice-management',
  title: 'Rice Management',
  description:
    'Purchases, sales, stock, ledgers and basic accounting for a rice mill or trader. Data stays in this browser.',
  unit: 'kg',
  itemLabel: 'Rice (kg)',
  currency: 'PKR',
  demoItems: [
    { name: 'Basmati Rice', openingQty: 1200, openingRate: 185 },
    { name: 'Rice Bran', openingQty: 300, openingRate: 85 },
  ],
  demoParties: [
    { name: 'Ali Rice Mill', type: 'supplier' },
    { name: 'Shahzaib Stores', type: 'customer' },
  ],
  referenceLabel: 'Bag / challan',
};

export const dieselConfig: AppConfig = {
  appId: 'diesel-management',
  title: 'Diesel Management',
  description:
    'Diesel purchases, sales, stock, vehicle-wise usage and basic accounting. Litres and prices stay in this browser.',
  unit: 'litre',
  itemLabel: 'Diesel (litre)',
  currency: 'PKR',
  demoItems: [{ name: 'High Speed Diesel', openingQty: 600, openingRate: 265 }],
  demoParties: [
    { name: 'Fuel Supply Co.', type: 'supplier' },
    { name: 'Transport Fleet', type: 'customer' },
  ],
  referenceLabel: 'Vehicle / tank',
  vehicleSupport: true,
  demoVehicles: [
    { name: 'Truck 1', plate: 'LD-001', tankCapacityLitres: 200 },
    { name: 'Truck 2', plate: 'LD-002', tankCapacityLitres: 200 },
  ],
  demoUsage: [
    {
      vehicleName: 'Truck 1',
      date: '2026-12-05',
      startOdometer: 10000,
      endOdometer: 10150,
      litresActual: 40,
      litresEstimated: 50,
    },
  ],
};
