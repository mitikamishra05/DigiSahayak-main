"use client";

import { useState } from "react";
import { MessageSquare, Star, Trash2, CheckCircle, Clock } from "lucide-react";

type Feedback = {
  id: number;
  userName: string;
  email: string;
  rating: number;
  message: string;
  date: string;
  status: "pending" | "reviewed" | "resolved";
  category: string;
};

export default function FeedbackPage() {
  const [feedbackList, setFeedbackList] = useState<Feedback[]>([
    {
      id: 1,
      userName: "Rajesh Kumar",
      email: "raj@example.com",
      rating: 5,
      message:
        "Excellent app! Very helpful for finding government schemes. The UI is user-friendly.",
      date: "2025-11-20",
      status: "reviewed",
      category: "positive",
    },
    {
      id: 2,
      userName: "Priya Singh",
      email: "priya@example.com",
      rating: 3,
      message: "The search feature could be improved. Sometimes it's slow to load results.",
      date: "2025-11-19",
      status: "pending",
      category: "suggestion",
    },
    {
      id: 3,
      userName: "Amit Patel",
      email: "amit@example.com",
      rating: 2,
      message: "Some schemes have outdated information. Please update the database.",
      date: "2025-11-18",
      status: "resolved",
      category: "issue",
    },
  ]);

  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(null);

  const filteredFeedback =
    filterStatus === "all"
      ? feedbackList
      : feedbackList.filter((f) => f.status === filterStatus);

  const sortedFeedback = [...filteredFeedback].sort((a, b) => {
    if (sortBy === "date") {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    } else if (sortBy === "rating") {
      return b.rating - a.rating;
    }
    return 0;
  });

  const handleStatusChange = (id: number, newStatus: Feedback["status"]) => {
    setFeedbackList(
      feedbackList.map((f) => (f.id === id ? { ...f, status: newStatus } : f))
    );
  };

  const handleDelete = (id: number) => {
    setFeedbackList(feedbackList.filter((f) => f.id !== id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "reviewed":
        return "bg-blue-100 text-blue-700";
      case "resolved":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock size={16} />;
      case "reviewed":
        return <MessageSquare size={16} />;
      case "resolved":
        return <CheckCircle size={16} />;
      default:
        return null;
    }
  };

  const stats = {
    total: feedbackList.length,
    pending: feedbackList.filter((f) => f.status === "pending").length,
    avgRating: (
      feedbackList.reduce((sum, f) => sum + f.rating, 0) / feedbackList.length
    ).toFixed(1),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Feedback & Support</h1>
        <p className="text-gray-600 mt-1">Manage user feedback and support requests</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Feedback" value={stats.total} icon="💬" />
        <StatCard title="Pending Review" value={stats.pending} icon="⏳" />
        <StatCard title="Avg Rating" value={`${stats.avgRating}/5`} icon="⭐" />
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-md flex gap-4 flex-wrap">
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">Status</label>
          <select
            title="Filter by status"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="reviewed">Reviewed</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">Sort By</label>
          <select
            title="Sort feedback"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="date">Latest First</option>
            <option value="rating">Highest Rating</option>
          </select>
        </div>
      </div>

      {/* Feedback Cards */}
      <div className="space-y-4">
        {sortedFeedback.map((feedback) => (
          <div key={feedback.id} className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-gray-800">{feedback.userName}</h3>
                <p className="text-sm text-gray-500">{feedback.email}</p>
              </div>
              <div className="flex items-center gap-2">
                {/* Rating Stars */}
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={
                        i < feedback.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }
                    />
                  ))}
                </div>
                <span className="font-semibold text-gray-700">{feedback.rating}/5</span>
              </div>
            </div>

            {/* Message */}
            <p className="text-gray-700 mb-4">{feedback.message}</p>

            {/* Status & Date */}
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-gray-500">{feedback.date}</span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 ${getStatusColor(feedback.status)}`}>
                {getStatusIcon(feedback.status)}
                {feedback.status.charAt(0).toUpperCase() + feedback.status.slice(1)}
              </span>
            </div>

            {/* Actions */}
            <div className="flex gap-2 flex-wrap">
              {feedback.status !== "resolved" && (
                <button
                  onClick={() => handleStatusChange(feedback.id, "resolved")}
                  className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm font-medium"
                >
                  Mark Resolved
                </button>
              )}
              {feedback.status === "pending" && (
                <button
                  onClick={() => handleStatusChange(feedback.id, "reviewed")}
                  className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium"
                >
                  Mark Reviewed
                </button>
              )}
              <button
                onClick={() => setSelectedFeedback(feedback)}
                className="px-3 py-1 bg-gray-500 hover:bg-gray-600 text-white rounded-lg text-sm font-medium"
              >
                Reply
              </button>
              <button
                onClick={() => handleDelete(feedback.id)}
                className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium flex items-center gap-1"
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Reply Modal */}
      {selectedFeedback && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">Reply to Feedback</h2>
            <p className="text-gray-600 mb-4">
              From: <strong>{selectedFeedback.userName}</strong>
            </p>
            <p className="bg-gray-100 p-3 rounded-lg mb-4 text-gray-700 text-sm">
              "{selectedFeedback.message}"
            </p>
            <textarea
              placeholder="Write your reply..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
              rows={4}
            />
            <div className="flex gap-4">
              <button
                onClick={() => setSelectedFeedback(null)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setSelectedFeedback(null);
                  alert("Reply sent!");
                }}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Send Reply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon }: any) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
        </div>
        <span className="text-4xl">{icon}</span>
      </div>
    </div>
  );
}
