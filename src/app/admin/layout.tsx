'use client';

import { useState, useEffect, createContext, useContext } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard, Package, ShoppingCart, Users, FileText, FolderTree,
  ClipboardList, LogOut, Menu, X, Star
} from 'lucide-react';

interface AdminUser {
  id: string; name: string; email: string; role: string;
}

const AdminContext = createContext<{ user: AdminUser | null; logout: () => void }>({ user: null, logout: () => {} });
export const useAdmin = () => useContext(AdminContext);

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/categories', label: 'Categories', icon: FolderTree },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/quotes', label: 'Quotes', icon: FileText },
  { href: '/admin/blog', label: 'Blog', icon: ClipboardList },
  { href: '/admin/reviews', label: 'Reviews', icon: Star },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === '/admin/login') { setLoading(false); return; }
    fetch('/api/admin/me').then(r => r.json()).then((data) => {
      if (data.user) { setUser(data.user); } else { router.push('/admin/login'); }
    }).catch(() => router.push('/admin/login')).finally(() => setLoading(false));
  }, [pathname, router]);

  const logout = async () => {
    await fetch('/api/admin/login', { method: 'DELETE' });
    document.cookie = 'admin-token=; path=/; max-age=0';
    setUser(null);
    router.push('/admin/login');
  };

  if (pathname === '/admin/login') return <>{children}</>;

  if (loading) return (
    <div className="flex h-screen items-center justify-center bg-gray-50">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
    </div>
  );

  if (!user) return null;

  return (
    <AdminContext.Provider value={{ user, logout }}>
      <div className="min-h-screen bg-gray-50">
        <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r transform transition-transform duration-200 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex items-center justify-between h-16 px-4 border-b">
            <Link href="/admin" className="text-lg font-bold text-primary">KimSafety Admin</Link>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden"><X className="h-5 w-5" /></button>
          </div>
          <nav className="p-4 space-y-1">
            {navItems.map(item => {
              const Icon = item.icon;
              const active = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
              return (
                <Link key={item.href} href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${active ? 'bg-primary/10 text-primary font-medium' : 'text-gray-600 hover:bg-gray-100'}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user.name}</p>
                <p className="text-xs text-gray-500 truncate">{user.email}</p>
              </div>
            </div>
            <button onClick={logout} className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-600 w-full px-3 py-2">
              <LogOut className="h-4 w-4" /> Sign Out
            </button>
          </div>
        </aside>
        <div className="lg:ml-64">
          <header className="sticky top-0 z-40 bg-white border-b h-16 flex items-center px-4 gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden"><Menu className="h-5 w-5" /></button>
            <div className="flex-1" />
            <Link href="/" className="text-sm text-gray-500 hover:text-primary">View Site</Link>
          </header>
          <main className="p-6">{children}</main>
        </div>
      </div>
    </AdminContext.Provider>
  );
}
