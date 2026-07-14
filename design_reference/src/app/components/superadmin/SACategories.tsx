import { useState } from "react";
import { Plus, Edit2, ToggleLeft, ToggleRight } from "lucide-react";
import { Badge } from "../shared/Badge";

const categoryIcons: Record<string, string> = {
  "STEM & Robotics": "🤖",
  "Sports": "⚽",
  "Music": "🎵",
  "Dance": "💃",
  "Arts & Crafts": "🎨",
  "Camps": "🏕️",
  "Tutoring": "📚",
  "Language Learning": "🌍",
  "Daycare": "🧸",
  "Special Needs Programs": "💛",
};

const initialCategories = [
  { id: 1, name: "STEM & Robotics", vendors: 12, activities: 28, bookings: 445, status: true },
  { id: 2, name: "Sports", vendors: 18, activities: 34, bookings: 612, status: true },
  { id: 3, name: "Music", vendors: 9, activities: 18, bookings: 289, status: true },
  { id: 4, name: "Dance", vendors: 7, activities: 15, bookings: 234, status: true },
  { id: 5, name: "Arts & Crafts", vendors: 11, activities: 22, bookings: 198, status: true },
  { id: 6, name: "Camps", vendors: 6, activities: 14, bookings: 167, status: true },
  { id: 7, name: "Tutoring", vendors: 15, activities: 31, bookings: 523, status: true },
  { id: 8, name: "Language Learning", vendors: 5, activities: 12, bookings: 145, status: false },
  { id: 9, name: "Daycare", vendors: 8, activities: 16, bookings: 312, status: true },
  { id: 10, name: "Special Needs Programs", vendors: 4, activities: 8, bookings: 87, status: true },
];

export function SACategories() {
  const [categories, setCategories] = useState(initialCategories);
  const [showAdd, setShowAdd] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [newName, setNewName] = useState("");

  const toggleStatus = (id: number) => {
    setCategories(cats => cats.map(c => c.id === id ? { ...c, status: !c.status } : c));
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>
            {categories.filter(c => c.status).length} active · {categories.filter(c => !c.status).length} inactive
          </p>
        </div>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] transition-colors shadow-sm"
          style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}>
          <Plus size={16} /> Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <div key={cat.id} className={`bg-white rounded-2xl border p-5 transition-all ${cat.status ? "border-gray-100 hover:shadow-md" : "border-gray-100 opacity-60"}`}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#FFF3CD] flex items-center justify-center text-2xl">
                  {categoryIcons[cat.name] || "📌"}
                </div>
                <div>
                  <p className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "14px", fontWeight: 700 }}>{cat.name}</p>
                  <Badge variant={cat.status ? "success" : "neutral"}>{cat.status ? "Active" : "Inactive"}</Badge>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => setEditId(cat.id)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors">
                  <Edit2 size={13} />
                </button>
                <button onClick={() => toggleStatus(cat.id)} className={`p-1.5 rounded-lg transition-colors ${cat.status ? "text-emerald-500 hover:bg-emerald-50" : "text-gray-400 hover:bg-gray-100"}`}>
                  {cat.status ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
                </button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-gray-100">
              {[
                { label: "Vendors", value: cat.vendors },
                { label: "Activities", value: cat.activities },
                { label: "Bookings", value: cat.bookings },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "18px", fontWeight: 700 }}>{stat.value}</p>
                  <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {showAdd && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl">
            <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "18px", fontWeight: 700 }}>Add Category</h3>
            <div>
              <label className="block text-[#14213D] mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>Category Name</label>
              <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="e.g. Cooking for Kids"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107]"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowAdd(false)} className="flex-1 py-2.5 rounded-xl border-2 border-gray-200 text-gray-600"
                style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}>Cancel</button>
              <button onClick={() => {
                if (newName.trim()) {
                  setCategories([...categories, { id: Date.now(), name: newName, vendors: 0, activities: 0, bookings: 0, status: true }]);
                  setNewName("");
                  setShowAdd(false);
                }
              }} className="flex-1 py-2.5 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] transition-colors"
                style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}>Add</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
