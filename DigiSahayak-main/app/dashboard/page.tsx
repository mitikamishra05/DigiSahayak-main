"use client";

import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import Link from "next/link";
import { FileText, Ticket, CheckCircle, AlertCircle } from "lucide-react";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  const { user } = session;

  // Redirect based on role
  if (user.role === "employee") {
    redirect("/employee");
  }

  if (user.role === "admin") {
    redirect("/admin");
  }

  // User Dashboard
  return (
    <div className="max-w-screen-xl mx-auto px-4 py-6 space-y-8">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user.name}!
        </h1>
        <p className="text-gray-600 mt-1">
          Your personal dashboard for government schemes
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          icon={FileText}
          title="My Documents"
          value={0}
          color="text-blue-600 bg-blue-100"
          description="Uploaded documents"
        />
        <StatCard
          icon={Ticket}
          title="Active Tickets"
          value={0}
          color="text-orange-600 bg-orange-100"
          description="Assistance requests"
        />
        <StatCard
          icon={CheckCircle}
          title="Applications"
          value={0}
          color="text-green-600 bg-green-100"
          description="Scheme applications"
        />
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ActionCard
            href="/"
            icon="🔍"
            title="Browse Schemes"
            description="Find schemes you're eligible for"
            color="bg-blue-100"
          />
          <ActionCard
            href="/my-documents"
            iconComponent={<FileText className="w-6 h-6 text-green-600" />}
            title="Upload Documents"
            description="Add your documents for verification"
            color="bg-green-100"
          />
          <ActionCard
            href="/my-tickets"
            iconComponent={<Ticket className="w-6 h-6 text-orange-600" />}
            title="My Tickets"
            description="View assistance requests"
            color="bg-orange-100"
          />
          <ActionCard
            href="/my-applications"
            iconComponent={<CheckCircle className="w-6 h-6 text-purple-600" />}
            title="My Applications"
            description="Track application status"
            color="bg-purple-100"
          />
        </div>
      </div>

      {/* Getting Started Guide */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-blue-900 mb-3 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" />
          Getting Started
        </h2>
        <ol className="space-y-2 text-sm text-blue-800">
          <li className="flex items-start gap-2">
            <span className="font-semibold">1.</span>
            <span>Browse available government schemes</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-semibold">2.</span>
            <span>Upload required documents for eligibility verification</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-semibold">3.</span>
            <span>Check which schemes you're eligible for</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-semibold">4.</span>
            <span>Request assistance for applying to schemes</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-semibold">5.</span>
            <span>Our employees will help you complete the application process</span>
          </li>
        </ol>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, title, value, color, description }: any) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex items-center justify-between">
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <p className="text-3xl font-bold text-gray-800">{value}</p>
        <p className="text-sm text-gray-600 mt-1">{description}</p>
      </div>
      <div className={`${color} p-4 rounded-lg flex items-center justify-center`}>
        {Icon && <Icon size={32} />}
      </div>
    </div>
  );
}

function ActionCard({ href, icon, iconComponent, title, description, color }: any) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
    >
      <div className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center`}>
        {icon && <span className="text-2xl">{icon}</span>}
        {iconComponent && iconComponent}
      </div>
      <div>
        <h3 className="font-medium text-gray-900">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </Link>
  );
}
