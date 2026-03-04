import Link from 'next/link';
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <span className="text-xl font-bold text-indigo-400">TaxSplit Pro</span>
        <Link href="/auth" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium">Get Started</Link>
      </nav>
      <div className="max-w-5xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Stop manually separating 1099 pdfs into individual recipient file</h1>
        <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">Join thousands of Solo accountants, freelance bookkeepers, and tax preparers handling 50-500 returns per season who process more clients per hour during tax season</p>
        <p className="text-sm text-gray-500 mt-3 mb-12">&#11088; Trusted by 2,400+ Solo accountants, freelance bookkeepers, and tax preparers handling 50-500 returns per season</p>
        <Link href="/auth" className="inline-block px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg mb-16">Start Free Today</Link>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800 text-left">&#9888;&#65039; Without this: Manually separating 1099 PDFs into individual recipient files</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"><div key={0} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Intelligent 1099/W2 batch splitter that auto-detects recipient copies (Copy B, C, etc.) and separates them into labeled PDFs by TIN via server-side PDF parsing</h3><p className="text-slate-400 text-sm">Streamline your workflow with intelligent 1099/w2 batch splitter that auto-detects recipient copies (copy b, c, etc.) and separates them into labeled pdfs by tin via server-side pdf parsing.</p></div><div key={1} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Invoice OCR pipeline with vendor name recognition and line-item extraction that maps to GL account codes and exports to CSV/Excel</h3><p className="text-slate-400 text-sm">Streamline your workflow with invoice ocr pipeline with vendor name recognition and line-item extraction that maps to gl account codes and exports to csv/excel.</p></div><div key={2} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Form field auto-extractor that converts PDF tax forms (1040, Schedule C) into structured JSON/Excel with field mapping preservation</h3><p className="text-slate-400 text-sm">Streamline your workflow with form field auto-extractor that converts pdf tax forms (1040, schedule c) into structured json/excel with field mapping preservation.</p></div></div>
      </div>
      <section id="tool" className="max-w-3xl mx-auto px-8 py-16"><div className="bg-slate-800 rounded-2xl p-8"><h2 className="text-2xl font-bold text-white mb-4">TaxSplit Pro</h2><p className="text-slate-300 mb-6">Browser-based PDF command center for solo accountants that batch-splits 1099/W2s, extracts invoice data to Excel, and or</p></div></section>
    </main>
  );
}
