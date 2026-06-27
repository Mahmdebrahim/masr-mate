import { useQuery } from "@tanstack/react-query";
import { getAllCompanions } from "../services/adminService";
import UserTable from "../components/UserTable";
import { UserCog } from "lucide-react";
import { QueryClient } from "@tanstack/react-query";
import Button from "../../../shared/components/ui/Button";
export default function AdminCompanionsPage() {
  const queryClient = new QueryClient()
  const { data = [], isLoading, isError } = useQuery({
    queryKey: ["admin-companions"],
    queryFn: getAllCompanions,
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
          <UserCog size={20} className="text-purple-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[#003366]">Companions</h1>
          <p className="text-sm text-gray-500">
            Manage all registered companions
          </p>
        </div>
      </div>

      {/* Error */}
      {isError && (
        <div className="bg-red-50 border flex justify-between items-center border-red-200 rounded-xl p-4 text-sm text-red-600">
          Failed to load companions. Please try again.
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4">
          <UserTable
            data={data}
            isLoading={isLoading}
            queryKey="admin-companions"
          />
        </div>
      </div>
    </div>
  );
}
