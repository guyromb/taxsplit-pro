import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'TaxSplit Pro', description: 'Browser-based PDF command center for solo accountants that batch-splits 1099/W2s, extracts invoice data to Excel, and or' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><head /><body className="bg-slate-950 text-slate-50 antialiased">{children}</body></html>);
}
