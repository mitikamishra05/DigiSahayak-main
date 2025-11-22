"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
} from "recharts";
import { Download, Filter } from "lucide-react";

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("month");

  const userGrowthData = [
    { date: "Week 1", users: 150, active: 100 },
    { date: "Week 2", users: 280, active: 180 },
    { date: "Week 3", users: 450, active: 320 },
    { date: "Week 4", users: 680, active: 520 },
  ];

  const schemeApplicationData = [
    { scheme: "PM Kisan", applications: 2500, approved: 2100, rejected: 150 },
    { scheme: "Mudra Loan", applications: 1850, approved: 1650, rejected: 100 },
    { scheme: "Skill Dev", applications: 950, approved: 850, rejected: 50 },
    { scheme: "PMJDY", applications: 1200, approved: 1050, rejected: 80 },
    { scheme: "Other", applications: 600, approved: 500, rejected: 40 },
  ];

  const conversionData = [
    { month: "Jan", views: 400, applications: 80, conversions: 20 },
    { month: "Feb", views: 520, applications: 130, conversions: 30 },
    { month: "Mar", views: 680, applications: 220, conversions: 45 },
    { month: "Apr", views: 750, applications: 300, conversions: 60 },
    { month: "May", views: 890, applications: 450, conversions: 90 },
    { month: "Jun", views: 1250, applications: 650, conversions: 150 },
  ];

  const topSchemesData = [
    { name: "PM Kisan Nidhi", applications: 2500, satisfaction: 4.8 },
    { name: "Mudra Loan", applications: 1850, satisfaction: 4.6 },
    { name: "Skill Development", applications: 950, satisfaction: 4.7 },
    { name: "PMJDY", applications: 1200, satisfaction: 4.5 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Analytics & Reports</h1>
          <p className="text-gray-600 mt-1">Comprehensive platform insights and performance metrics</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
          <Download size={20} /> Export Report
        </button>
      </div>

      {/* Time Range Filter */}
      <div className="bg-white p-4 rounded-lg shadow-md flex gap-4 items-center">
        <Filter size={20} className="text-gray-600" />
        <div className="flex gap-2">
          {["week", "month", "year"].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg capitalize font-medium transition ${
                timeRange === range
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Last {range}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <MetricCard title="Total Views" value="15.8K" change="+12.5%" color="bg-blue-500" />
        <MetricCard title="Applications" value="3,247" change="+8.3%" color="bg-green-500" />
        <MetricCard title="Approvals" value="2,850" change="+15.2%" color="bg-purple-500" />
        <MetricCard title="Avg. Satisfaction" value="4.6/5" change="+3.1%" color="bg-orange-500" />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Growth */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">User Growth Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={userGrowthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="users" fill="#3b82f6" stroke="#3b82f6" />
              <Area type="monotone" dataKey="active" fill="#10b981" stroke="#10b981" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Scheme Applications */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">Scheme Application Status</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={schemeApplicationData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="scheme" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="approved" fill="#10b981" />
              <Bar dataKey="rejected" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Conversion Funnel */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">Conversion Funnel Analysis</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={conversionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="views" stroke="#8884d8" strokeWidth={2} />
              <Line type="monotone" dataKey="applications" stroke="#82ca9d" strokeWidth={2} />
              <Line type="monotone" dataKey="conversions" stroke="#ffc658" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Top Schemes Performance */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">Top Schemes Performance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="applications" label={{ value: "Applications", position: "insideBottomRight", offset: -10 }} />
              <YAxis label={{ value: "Satisfaction (out of 5)", angle: -90, position: "insideLeft" }} />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} />
              <Scatter name="Schemes" data={topSchemesData} fill="#8884d8" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Report */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4">Detailed Performance Report</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left">Metric</th>
                <th className="p-3 text-right">Last Week</th>
                <th className="p-3 text-right">Last Month</th>
                <th className="p-3 text-right">Change %</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-3 font-medium">Total Users</td>
                <td className="p-3 text-right">1,050</td>
                <td className="p-3 text-right">1,250</td>
                <td className="p-3 text-right text-green-600 font-semibold">+19%</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-3 font-medium">Active Users</td>
                <td className="p-3 text-right">750</td>
                <td className="p-3 text-right">890</td>
                <td className="p-3 text-right text-green-600 font-semibold">+18.7%</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-3 font-medium">New Applications</td>
                <td className="p-3 text-right">850</td>
                <td className="p-3 text-right">1,200</td>
                <td className="p-3 text-right text-green-600 font-semibold">+41.2%</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-3 font-medium">Approval Rate</td>
                <td className="p-3 text-right">87%</td>
                <td className="p-3 text-right">88.5%</td>
                <td className="p-3 text-right text-green-600 font-semibold">+1.7%</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-3 font-medium">Avg. Response Time</td>
                <td className="p-3 text-right">2.4 days</td>
                <td className="p-3 text-right">2.1 days</td>
                <td className="p-3 text-right text-green-600 font-semibold">-12.5%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, change, color }: any) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-center justify-between mb-2">
        <p className="text-gray-600 text-sm font-medium">{title}</p>
        <div className={`${color} p-3 rounded-lg text-white`}>
          <span className="text-lg font-bold">📊</span>
        </div>
      </div>
      <p className="text-3xl font-bold text-gray-800">{value}</p>
      <p className="text-green-600 text-sm font-semibold mt-2">{change} from last period</p>
    </div>
  );
}

