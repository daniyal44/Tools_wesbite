import type { Metadata } from 'next';
import { ManagedApp } from '@/components/applications/managed-app';
import { dieselConfig } from '@/lib/accounting/app-config';
import { SITE_NAME, absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: `Diesel Management — Purchases, Stock and Usage | ${SITE_NAME}`,
  description:
    'Track diesel purchases, sales, stock, vehicle/tank references and basic accounting in litres. Browser-local, no signup.',
  alternates: { canonical: absoluteUrl('/applications/diesel-management') },
};

export default function DieselManagementPage() {
  return <ManagedApp config={dieselConfig} />;
}
