"use client";

import { useEffect, useState } from "react";
import { Edit2, Trash2, Plus, Search, Eye } from "lucide-react";

type Scheme = {
  id: number;
  name: string;
  category: string;
  department: string;
  status: string;
  applicants: number;
};

export default function SchemeManagementPage() {
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [filteredSchemes, setFilteredSchemes] = useState<Scheme[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingScheme, setEditingScheme] = useState<Scheme | null>(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    department: "",
    status: "active",
  });

  useEffect(() => {
    fetchSchemes();
  }, []);

  const fetchSchemes = async () => {
    try {
      const response = await fetch("/api/admin/schemes");
      const data = await response.json();
      setSchemes(data || []);
      setFilteredSchemes(data || []);
    } catch (error) {
      console.error("Error fetching schemes:", error);
      setSchemes([
        {
          id: 1,
          name: "PM Kisan Nidhi",
          category: "Agriculture",
          department: "Ministry of Agriculture",
          status: "active",
          applicants: 2500,
        },
        {
          id: 2,
          name: "Mudra Loan Scheme",
          category: "Finance",
          department: "Ministry of MSME",
          status: "active",
          applicants: 1850,
        },
        {
          id: 3,
          name: "Skill Development",
          category: "Education",
          department: "Ministry of Education",
          status: "active",
          applicants: 950,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value;
    setSearchTerm(term);
    const filtered = schemes.filter(
      (scheme) =>
        scheme.name.toLowerCase().includes(term.toLowerCase()) ||
        scheme.category.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredSchemes(filtered);
  };

  const handleAdd = () => {
    setEditingScheme(null);
    setFormData({ name: "", category: "", department: "", status: "active" });
    setShowModal(true);
  };

  const handleEdit = (scheme: Scheme) => {
    setEditingScheme(scheme);
    setFormData(scheme);
    setShowModal(true);
  };

  const handleSave = () => {
    if (editingScheme) {
      setSchemes(
        schemes.map((s) =>
          s.id === editingScheme.id
            ? { ...formData, id: editingScheme.id, applicants: editingScheme.applicants }
            : s
        )
      );
    } else {
      setSchemes([...schemes, { ...formData, id: Date.now(), applicants: 0 }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: number) => {
    setSchemes(schemes.filter((s) => s.id !== id));
  };

  if (loading) return <div className="text-center py-10">Loading...</div>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Scheme Management</h1>
          <p className="text-gray-600 mt-1">Manage all government schemes</p>
        </div>
        <button
          onClick={handleAdd}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus size={20} /> Add Scheme
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <div className="relative">
          <Search size={20} className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search schemes by name or category..."
            value={searchTerm}
            onChange={handleSearch}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Schemes Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-4 text-left">Scheme Name</th>
                <th className="p-4 text-left">Category</th>
                <th className="p-4 text-left">Department</th>
                <th className="p-4 text-left">Applicants</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSchemes.map((scheme) => (
                <tr key={scheme.id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-4 font-medium text-gray-800">{scheme.name}</td>
                  <td className="p-4 text-gray-600">{scheme.category}</td>
                  <td className="p-4 text-gray-600 text-sm">{scheme.department}</td>
                  <td className="p-4 font-semibold text-blue-600">{scheme.applicants}</td>
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm capitalize ${
                        scheme.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {scheme.status}
                    </span>
                  </td>
                  <td className="p-4 flex gap-2">
                    <button
                      onClick={() => handleEdit(scheme)}
                      title="Edit scheme"
                      className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      title="View details"
                      className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(scheme.id)}
                      title="Delete scheme"
                      className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">
              {editingScheme ? "Edit Scheme" : "Add New Scheme"}
            </h2>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Scheme Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Department"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <select
                title="Select status"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div className="flex gap-4 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
