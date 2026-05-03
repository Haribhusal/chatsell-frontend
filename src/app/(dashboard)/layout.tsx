import Link from 'next/link';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6">
        <div className="text-2xl font-bold mb-8">ChatSell</div>
        <nav className="space-y-4">
          <Link href="/dashboard" className="block hover:text-slate-300">Overview</Link>
          <Link href="/dashboard/products" className="block hover:text-slate-300">Products</Link>
          <Link href="/dashboard/orders" className="block hover:text-slate-300">Orders</Link>
          <Link href="/dashboard/customers" className="block hover:text-slate-300">Customers</Link>
          <Link href="/dashboard/settings" className="block hover:text-slate-300">Settings</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 bg-slate-50">
        {children}
      </main>
    </div>
  );
}
