"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  Menu,
  Home,
  Search,
  Bell,
  LayoutGrid,
  ArrowLeft,
  Users,
  BookOpen,
  BarChart3,
  MessageSquare,
  Settings,
  LogOut,
} from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  const menuItems = [
    { href: "/admin/dashboard", label: "Dashboard", icon: LayoutGrid },
    { href: "/admin/users", label: "User Management", icon: Users },
    { href: "/admin/schemes", label: "Scheme Management", icon: BookOpen },
    { href: "/admin/analytics", label: "Analytics & Reports", icon: BarChart3 },
    { href: "/admin/feedback", label: "Feedback & Support", icon: MessageSquare },
    { href: "/admin/settings", label: "Admin Settings", icon: Settings },
  ];

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* -------- TOP SECTION (Sidebar + Content) -------- */}
      <div className="flex flex-1 overflow-hidden">
        {/* ---- SIDEBAR ---- */}
        <div
          className={`
            ${open ? "w-64" : "w-16"}
            bg-gradient-to-b from-gray-900 to-gray-800 text-white transition-all duration-300
            flex flex-col shadow-lg
          `}
        >
          {/* Sidebar Header + Toggle */}
          <div className="flex items-center justify-between p-4 border-b border-gray-700">
            <div className="flex items-center gap-2">
              {open && <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">DigiSahayak</h1>}
              {/* BACK BUTTON */}
              <button
                onClick={() => router.back()}
                className="flex items-center gap-1 text-gray-300 hover:text-white transition"
                title="Go back"
              >
                <ArrowLeft size={20} />
              </button>
            </div>
            {/* HAMBURGER TOGGLE */}
            <button
              onClick={() => setOpen(!open)}
              className="p-1 hover:bg-gray-700 rounded-lg transition"
              title="Toggle sidebar"
            >
              <Menu size={24} />
            </button>
          </div>

          {/* Admin Menu */}
          <nav className="flex flex-col mt-6 space-y-1 flex-1 px-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg transition-all
                    ${
                      active
                        ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md"
                        : "hover:bg-gray-700 text-gray-300 hover:text-white"
                    }
                  `}
                  title={item.label}
                >
                  <Icon size={20} className="flex-shrink-0" />
                  {open && <span className="text-sm font-medium">{item.label}</span>}
                </Link>
              );
            })}
          </nav>

          {/* Logout Button */}
          <div className="p-4 border-t border-gray-700">
            <button
              onClick={() => router.push("/login")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-red-600/20 transition"
              title="Logout"
            >
              <LogOut size={20} />
              {open && <span className="text-sm font-medium">Logout</span>}
            </button>
          </div>
        </div>

        {/* ---- MAIN CONTENT ---- */}
        <div className="flex-1 p-6 overflow-auto">{children}</div>
      </div>

      {/* -------- BOTTOM NAVIGATION BAR (fixed) -------- */}
      <div className="w-full bg-white border-t border-gray-300 fixed bottom-0 left-0 flex justify-around py-3 shadow-lg">
        <Link
          href="/"
          className="flex flex-col items-center text-gray-700 hover:text-blue-600 transition"
          title="Home"
        >
          <Home size={22} />
          <span className="text-xs mt-1">Home</span>
        </Link>

        <Link
          href="/search"
          className="flex flex-col items-center text-gray-700 hover:text-blue-600 transition"
          title="Search"
        >
          <Search size={22} />
          <span className="text-xs mt-1">Search</span>
        </Link>

        <Link
          href="/updates"
          className="flex flex-col items-center text-gray-700 hover:text-blue-600 transition"
          title="Updates"
        >
          <Bell size={22} />
          <span className="text-xs mt-1">Updates</span>
        </Link>

        <Link
          href="/admin/dashboard"
          className="flex flex-col items-center text-gray-700 hover:text-blue-600 transition"
          title="Dashboard"
        >
          <LayoutGrid size={22} />
          <span className="text-xs mt-1">Dashboard</span>
        </Link>
      </div>
    </div>
  );
}