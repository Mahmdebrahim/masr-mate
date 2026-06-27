import { useQuery } from "@tanstack/react-query";
import { getAllTourGuides } from "../services/adminService";
import UserTable from "../components/UserTable";
import { Map } from "lucide-react";

export default function TourGuidesPage() {
  const { data = [], isLoading, isError } = useQuery({
    queryKey: ["admin-tourguides"],
    queryFn: getAllTourGuides,
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#FBB03B]/10 flex items-center justify-center">
          <Map size={20} className="text-[#FBB03B]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[#003366]">Tour Guides</h1>
          <p className="text-sm text-gray-500">
            Manage all registered tour guides
          </p>
        </div>
      </div>

      {/* Error */}
      {isError && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-600">
          Failed to load tour guides. Please try again.
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4">
          <UserTable
            data={data}
            isLoading={isLoading}
            queryKey="admin-tourguides"
          />
        </div>
      </div>
    </div>
  );
}
