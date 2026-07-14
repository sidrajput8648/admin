import { Building2, MapPin, Users, Activity } from "lucide-react";
import { Badge } from "../shared/Badge";

const orgs = [
  { id: 1, name: "Giggle Grove Dallas", type: "Main Platform", location: "Dallas, TX", vendors: 104, parents: 3847, status: "Active" },
  { id: 2, name: "North Dallas Division", type: "Regional", location: "Plano & Frisco, TX", vendors: 38, parents: 1240, status: "Active" },
  { id: 3, name: "South Dallas Division", type: "Regional", location: "Allen & McKinney, TX", vendors: 31, parents: 980, status: "Active" },
  { id: 4, name: "East Dallas Division", type: "Regional", location: "Garland & Richardson, TX", vendors: 22, parents: 712, status: "Active" },
];

export function SAOrganizations() {
  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {orgs.map((org) => (
          <div key={org.id} className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-all hover:-translate-y-0.5">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#FFF3CD] flex items-center justify-center flex-shrink-0">
                <Building2 size={22} className="text-[#FFC107]" />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 700 }}>{org.name}</h3>
                  <Badge variant="success">{org.status}</Badge>
                </div>
                <span className="px-2 py-0.5 bg-[#F8F9FA] rounded-lg text-gray-500 border border-gray-200"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{org.type}</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 mb-4">
              <MapPin size={12} className="text-gray-400" />
              <span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{org.location}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#F8F9FA] flex items-center justify-center">
                  <Users size={14} className="text-[#14213D]" />
                </div>
                <div>
                  <p className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "16px", fontWeight: 700 }}>{org.parents.toLocaleString()}</p>
                  <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "10px" }}>Parents</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#F8F9FA] flex items-center justify-center">
                  <Activity size={14} className="text-[#FFC107]" />
                </div>
                <div>
                  <p className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "16px", fontWeight: 700 }}>{org.vendors}</p>
                  <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "10px" }}>Vendors</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
