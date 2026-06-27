import { useQuery } from "@tanstack/react-query";
import { getAllTourists } from "../services/adminService";
import UserTable from "../components/UserTable";
import { Users } from "lucide-react";

export default function TouristsPage() {
  const {
    data = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["admin-tourists"],
    queryFn: getAllTourists,
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
          <Users size={20} className="text-[#003366]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[#003366]">Tourists</h1>
          <p className="text-sm text-gray-500">
            Manage all registered tourists
          </p>
        </div>
      </div>

      {/* Error */}
      {isError && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-600">
          Failed to load users. Please try again.
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4">
          <UserTable
            data={data}
            isLoading={isLoading}
            queryKey="admin-tourists"
          />
        </div>
      </div>
    </div>
  );
}
