"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Users, BookOpen, MessageSquare } from "lucide-react";

export default function DashboardPage() {
  const [stats] = useState({
    totalUsers: 1250,
    activeUsers: 890,
    totalSchemes: 45,
    feedbackCount: 156,
  });

  const [chartData] = useState([
    { month: "Jan", users: 400, schemes: 240 },
    { month: "Feb", users: 520, schemes: 290 },
    { month: "Mar", users: 680, schemes: 350 },
    { month: "Apr", users: 750, schemes: 410 },
    { month: "May", users: 890, schemes: 480 },
    { month: "Jun", users: 1250, schemes: 520 },
  ]);

  const [userDistribution] = useState([
    { name: "Students", value: 450 },
    { name: "Workers", value: 380 },
    { name: "Farmers", value: 320 },
    { name: "Others", value: 100 },
  ]);

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];

  return (
    <div className="flex-1 overflow-auto p-6 space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 rounded-lg">
        <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-blue-100">
          Welcome back! Here's an overview of your platform.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard icon={Users} title="Total Users" value={stats.totalUsers} color="bg-blue-500" />
        <StatCard icon={Users} title="Active Users" value={stats.activeUsers} color="bg-green-500" />
        <StatCard icon={BookOpen} title="Total Schemes" value={stats.totalSchemes} color="bg-purple-500" />
        <StatCard icon={MessageSquare} title="Feedback" value={stats.feedbackCount} color="bg-orange-500" />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User & Scheme Growth */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">Growth Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="schemes" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* User Distribution */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">User Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={userDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }: { name: string; value: number }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {userDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Registration */}
        <div className="bg-white p-6 rounded-lg shadow-md lg:col-span-2">
          <h2 className="text-xl font-bold mb-4">Monthly Registration Analysis</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="users" fill="#3b82f6" />
              <Bar dataKey="schemes" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4">Recent Activities</h2>
        <div className="space-y-3">
          <ActivityItem message="New user registered: Rajesh Kumar" time="5 minutes ago" />
          <ActivityItem message="Scheme updated: PM Kisan Nidhi" time="15 minutes ago" />
          <ActivityItem message="Feedback received: Excellent app experience" time="1 hour ago" />
          <ActivityItem message="System backup completed" time="3 hours ago" />
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, title, value, color }: any) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <p className="text-3xl font-bold text-gray-800">{value}</p>
      </div>
      <div className={`${color} p-4 rounded-lg text-white flex items-center justify-center`}>
        <Icon size={32} />
      </div>
    </div>
  );
}

function ActivityItem({ message, time }: any) {
  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
      <p className="text-gray-700">{message}</p>
      <span className="text-xs text-gray-500">{time}</span>
    </div>
  );
}
