import type { Metadata } from 'next';
import { ManagedApp } from '@/components/applications/managed-app';
import { riceConfig } from '@/lib/accounting/app-config';
import { SITE_NAME, absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: `Rice Management — Purchases, Stock and Ledgers | ${SITE_NAME}`,
  description:
    'Track rice purchases, sales, stock, supplier and customer ledgers, expenses and basic profit-and-loss reports. Browser-local, no signup.',
  alternates: { canonical: absoluteUrl('/applications/rice-management') },
};

export default function RiceManagementPage() {
  return <ManagedApp config={riceConfig} />;
}
