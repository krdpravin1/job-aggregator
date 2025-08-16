import './globals.css';
export const metadata = { title: 'Job Aggregator', description: 'Donation based job aggregator' };
export default function RootLayout({ children }: any){ return (
  <html lang="en"><body>
    <header className="sticky top-0 bg-white/80 border-b"><div className="container-narrow flex items-center justify-between py-3">
      <div className="flex items-center gap-2"><span className="h-8 w-8 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold">J</span><span className="font-semibold">Job Aggregator</span></div>
      <a href="/support" className="rounded-2xl bg-slate-900 text-white px-4 py-2">Support ❤</a>
    </div></header>
    <main className="container-narrow py-6">{children}</main>
    <footer className="border-t border-slate-200"><div className="container-narrow py-6 text-sm text-slate-500">© {new Date().getFullYear()} Job Aggregator</div></footer>
  </body></html>
)};
