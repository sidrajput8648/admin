import { useState } from "react";
import { Search, Plus, Edit2, Save, X, Clock, Users, DollarSign, Activity, Tag, MoreVertical } from "lucide-react";
import { Badge } from "../shared/Badge";
import { SACategories } from "./SACategories";
import { toast } from "../shared/Toast";

interface SAActivitiesProps {
  onAddActivity?: () => void;
}

const initialActivities = [
  { id: 1, name: "Junior Robotics Camp", vendor: "Little Einsteins STEM Lab", category: "STEM & Robotics", price: 149, schedule: "Mon, Wed, Fri · 3:00 PM", capacity: 12, enrolled: 10, status: "Active" },
  { id: 2, name: "Ballet Fundamentals", vendor: "Dallas Dance Academy", category: "Dance", price: 89, schedule: "Tue, Thu · 4:30 PM", capacity: 15, enrolled: 15, status: "Full" },
  { id: 3, name: "Young Coders Python", vendor: "TechKids Dallas", category: "STEM & Robotics", price: 179, schedule: "Sat · 9:00 AM", capacity: 8, enrolled: 5, status: "Active" },
  { id: 4, name: "Watercolor Workshop", vendor: "Creative Minds Art Studio", category: "Arts & Crafts", price: 69, schedule: "Sun · 10:00 AM", capacity: 10, enrolled: 7, status: "Active" },
  { id: 5, name: "Junior Soccer League", vendor: "Lone Star Soccer Academy", category: "Sports", price: 125, schedule: "Sat, Sun · 8:00 AM", capacity: 20, enrolled: 18, status: "Active" },
  { id: 6, name: "Piano for Beginners", vendor: "Harmony Music School", category: "Music", price: 95, schedule: "Mon, Wed · 5:00 PM", capacity: 6, enrolled: 0, status: "Suspended" },
  { id: 7, name: "Spanish for Kids", vendor: "Dallas Language Center", category: "Language Learning", price: 79, schedule: "Tue, Thu · 3:30 PM", capacity: 10, enrolled: 8, status: "Active" },
];

export function SAActivities({ onAddActivity }: SAActivitiesProps) {
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"list" | "categories">("list");
  const [search, setSearch] = useState("");
  const [activities, setActivities] = useState(initialActivities);
  const [editId, setEditId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [newActivity, setNewActivity] = useState({ name: "", vendor: "", category: "STEM & Robotics", price: "", schedule: "", capacity: "" });

  const filtered = activities.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.vendor.toLowerCase().includes(search.toLowerCase()) ||
    a.category.toLowerCase().includes(search.toLowerCase())
  );

  const startEdit = (act: typeof activities[0]) => {
    setEditId(act.id);
    setEditName(act.name);
    setEditPrice(String(act.price));
  };

  const saveEdit = (id: number) => {
    if (!editName.trim()) { toast("error", "Activity name cannot be empty."); return; }
    setActivities(a => a.map(x => x.id === id ? { ...x, name: editName, price: Number(editPrice) || x.price } : x));
    setEditId(null);
    toast("success", "Activity updated successfully!");
  };

  const handleAdd = () => {
    if (!newActivity.name.trim() || !newActivity.vendor.trim()) {
      toast("error", "Name and Vendor are required."); return;
    }
    const added = {
      id: Date.now(), name: newActivity.name, vendor: newActivity.vendor,
      category: newActivity.category, price: Number(newActivity.price) || 0,
      schedule: newActivity.schedule || "TBD", capacity: Number(newActivity.capacity) || 10,
      enrolled: 0, status: "Active"
    };
    setActivities(a => [added, ...a]);
    setShowAddModal(false);
    setNewActivity({ name: "", vendor: "", category: "STEM & Robotics", price: "", schedule: "", capacity: "" });
    toast("success", `"${added.name}" added successfully!`);
  };

  const categories = ["STEM & Robotics", "Sports", "Music", "Dance", "Arts & Crafts", "Camps", "Tutoring", "Language Learning", "Daycare", "Special Needs Programs"];

  return (
    <div className="p-6 space-y-6">
      {/* Tabs */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-2">
        <div className="flex gap-2 bg-gray-100 p-1.5 rounded-2xl">
          <button
            onClick={() => setActiveTab("list")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all duration-150 ${activeTab === "list" ? "bg-white text-[#14213D] shadow-sm font-semibold" : "text-gray-500 hover:text-gray-700"}`}
            style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
          >
            <Activity size={16} /> Activity Directory
          </button>
          <button
            onClick={() => setActiveTab("categories")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all duration-150 ${activeTab === "categories" ? "bg-white text-[#14213D] shadow-sm font-semibold" : "text-gray-500 hover:text-gray-700"}`}
            style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
          >
            <Tag size={16} /> Category Settings
          </button>
        </div>
        <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>Activity Management</span>
      </div>

      {activeTab === "list" ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input placeholder="Search activities..." value={search} onChange={(e) => setSearch(e.target.value)}
                className="pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white outline-none focus:border-[#FFC107] w-72"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
            </div>
            <button onClick={() => setShowAddModal(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] transition-colors shadow-sm"
              style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}>
              <Plus size={16} /> Add Activity
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#F8F9FA]">
                    {["Activity", "Vendor", "Category", "Price", "Schedule", "Capacity", "Status", "Actions"].map((h) => (
                      <th key={h} className="px-5 py-3 text-left" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((act) => (
                    <tr key={act.id} className="border-t border-gray-50 hover:bg-[#F8F9FA] transition-colors">
                      <td className="px-5 py-4">
                        {editId === act.id ? (
                          <input value={editName} onChange={e => setEditName(e.target.value)}
                            className="w-full px-2 py-1 rounded-lg border border-[#FFC107] outline-none text-[#14213D]"
                            style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }} autoFocus />
                        ) : (
                          <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{act.name}</p>
                        )}
                      </td>
                      <td className="px-5 py-4"><span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{act.vendor}</span></td>
                      <td className="px-5 py-4"><span className="px-2.5 py-1 rounded-lg bg-[#FFF3CD] text-[#856404]" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}>{act.category}</span></td>
                      <td className="px-5 py-4">
                        {editId === act.id ? (
                          <input value={editPrice} onChange={e => setEditPrice(e.target.value)} type="number"
                            className="w-20 px-2 py-1 rounded-lg border border-[#FFC107] outline-none text-[#14213D]"
                            style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
                        ) : (
                          <div className="flex items-center gap-1">
                            <DollarSign size={12} className="text-emerald-500" />
                            <span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{act.price}</span>
                            <span className="text-gray-400" style={{ fontSize: "11px" }}>/mo</span>
                          </div>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5">
                          <Clock size={11} className="text-gray-400" />
                          <span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{act.schedule}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div>
                          <div className="flex items-center gap-1.5 mb-1">
                            <Users size={11} className="text-gray-400" />
                            <span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}>{act.enrolled}/{act.capacity}</span>
                          </div>
                          <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${(act.enrolled / act.capacity) * 100}%`, background: act.enrolled === act.capacity ? "#EF4444" : "#FFC107" }} />
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <Badge variant={act.status === "Active" ? "success" : act.status === "Full" ? "info" : "danger"}>{act.status}</Badge>
                      </td>
                      <td className="px-5 py-4 relative">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={(e) => { e.stopPropagation(); setOpenMenuId(openMenuId === act.id ? null : act.id); }}
                            className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                          >
                            <MoreVertical size={16} />
                          </button>
                        </div>
                        {openMenuId === act.id && (
                          <div className="absolute right-5 top-12 mt-1 w-28 bg-white rounded-xl border border-gray-200 shadow-xl z-20 py-1" style={{ fontFamily: "Inter, sans-serif" }}>
                            <button
                              onClick={() => {
                                setOpenMenuId(null);
                                toast("info", `Activity: ${act.name}\nProvider: ${act.vendor}\nPrice: $${act.price}/mo\nSchedule: ${act.schedule}`);
                              }}
                              className="w-full text-left px-3.5 py-1.5 text-xs text-[#14213D] hover:bg-[#FFF3CD] transition-colors"
                            >
                              View
                            </button>
                            <button
                              onClick={() => {
                                setOpenMenuId(null);
                                if (editId === act.id) {
                                  setEditId(null);
                                } else {
                                  startEdit(act);
                                }
                              }}
                              className="w-full text-left px-3.5 py-1.5 text-xs text-[#14213D] hover:bg-[#FFF3CD] transition-colors"
                            >
                              {editId === act.id ? "Cancel Edit" : "Edit"}
                            </button>
                            <button
                              disabled={editId !== act.id}
                              onClick={() => {
                                setOpenMenuId(null);
                                saveEdit(act.id);
                              }}
                              className={`w-full text-left px-3.5 py-1.5 text-xs transition-colors ${
                                editId === act.id
                                  ? "text-[#14213D] hover:bg-[#FFF3CD]"
                                  : "text-gray-300 cursor-not-allowed"
                              }`}
                            >
                              Save
                            </button>
                            <button
                              onClick={() => {
                                setOpenMenuId(null);
                                setActivities(a => a.filter(x => x.id !== act.id));
                                toast("success", "Activity deleted successfully!");
                              }}
                              className="w-full text-left px-3.5 py-1.5 text-xs text-red-600 hover:bg-red-50 transition-colors"
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <SACategories />
      )}

      {/* Add Activity Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowAddModal(false)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "18px", fontWeight: 700 }}>Add New Activity</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600 transition-colors"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              {[
                { label: "Activity Name *", key: "name", placeholder: "e.g. Junior Chess Club", type: "text" },
                { label: "Vendor / Provider *", key: "vendor", placeholder: "e.g. Dallas Chess Academy", type: "text" },
                { label: "Price ($/mo)", key: "price", placeholder: "e.g. 99", type: "number" },
                { label: "Schedule", key: "schedule", placeholder: "e.g. Mon, Wed · 4:00 PM", type: "text" },
                { label: "Capacity", key: "capacity", placeholder: "e.g. 12", type: "number" },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-[#14213D] mb-1" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>{f.label}</label>
                  <input type={f.type} placeholder={f.placeholder} value={(newActivity as any)[f.key]}
                    onChange={e => setNewActivity(n => ({ ...n, [f.key]: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107]"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
                </div>
              ))}
              <div>
                <label className="block text-[#14213D] mb-1" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>Category</label>
                <select value={newActivity.category} onChange={e => setNewActivity(n => ({ ...n, category: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107]"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>
                  {categories.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowAddModal(false)} className="flex-1 py-2.5 rounded-xl border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}>Cancel</button>
              <button onClick={handleAdd} className="flex-1 py-2.5 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] transition-colors shadow-sm"
                style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}>Add Activity</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
