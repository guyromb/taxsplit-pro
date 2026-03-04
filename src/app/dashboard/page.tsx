'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
export default function Dashboard() {
  const router = useRouter();
  useEffect(() => { if (!localStorage.getItem('auth_token')) router.push('/auth'); }, [router]);
  return (<main className="min-h-screen bg-slate-950 text-slate-50 p-8"><div className="max-w-5xl mx-auto"><h1 className="text-3xl font-bold mb-2">TaxSplit Pro</h1><p className="text-slate-400 mb-8">Browser-based PDF command center for solo accountants that batch-splits 1099/W2s, extracts invoice data to Excel, and or</p><div className="grid grid-cols-1 md:grid-cols-3 gap-6"><div key={0} className="bg-slate-800 rounded-xl p-6"><h3 className="font-semibold text-slate-200 mb-2">Intelligent 1099/W2 batch splitter that auto-detects recipient copies (Copy B, C, etc.) and separates them into labeled PDFs by TIN via server-side PDF parsing</h3><p className="text-slate-400 text-sm">Feature active</p></div><div key={1} className="bg-slate-800 rounded-xl p-6"><h3 className="font-semibold text-slate-200 mb-2">Invoice OCR pipeline with vendor name recognition and line-item extraction that maps to GL account codes and exports to CSV/Excel</h3><p className="text-slate-400 text-sm">Feature active</p></div><div key={2} className="bg-slate-800 rounded-xl p-6"><h3 className="font-semibold text-slate-200 mb-2">Form field auto-extractor that converts PDF tax forms (1040, Schedule C) into structured JSON/Excel with field mapping preservation</h3><p className="text-slate-400 text-sm">Feature active</p></div></div></div></main>);
}
