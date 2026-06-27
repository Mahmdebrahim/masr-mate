import { useState, useRef } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import Button from "../../../shared/components/ui/Button";
import { Tag } from "primereact/tag";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { Toast } from "primereact/toast";
import { InputText } from "primereact/inputtext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteUser } from "../services/adminService";
import { useMutate } from "../../../hooks/useCustomQuery";
import EditUserModal from "./EditUserModal";
import "primereact/resources/primereact.min.css";
import {
  Loader2,
  PencilIcon,
  Trash2Icon,
  TriangleAlertIcon,
  VerifiedIcon,
} from "lucide-react";
import UsersTableSkeleton from "./TableSkeleton";
import { Dropdown } from "primereact/dropdown";
import { verifiyUser } from "../services/adminService";


const statusSeverity = {
  active: "success",
  inactive: "secondary",
  deleted: "danger",
  banned: "warning",
};

const statusOptions = [
  { label: "Active", value: 1 },
  { label: "Inactive", value: 2 },
  { label: "Suspended", value: 3 },
  { label: "Deleted", value: 4 },
];

const verifiyOptions = [
  { label: "pending", value: 1 },
  { label: "verified", value: 2 },
  { label: "rejected", value: 3 },
  { label: "expired", value: 4 },
];

export default function UserTable({ data = [], isLoading, queryKey }) {
  const toast = useRef(null);

  const queryClient = useQueryClient();

  const [globalFilter, setGlobalFilter] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [editVisible, setEditVisible] = useState(false);

  const isTagOnly = ["admin-users", "admin-tourists"].includes(queryKey);
  const isDropdown = ["admin-companions", "admin-tourguides"].includes(
    queryKey,
  );


  const { mutate: remove, isPending: removing } = useMutate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKey] });
      toast.current.show({
        severity: "success",
        summary: "Deleted",
        detail: "User removed successfully",
        life: 3000,
      });
    },
    onError: () => {
      toast.current.show({
        severity: "error",
        summary: "Error",
        detail: "Failed to delete user",
        life: 3000,
      });
    },
  });

  const { mutate: verifiy, isPending: verifing } = useMutate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKey });
      toast.current.show({
        severity: "success",
        summary: "Updated",
        detail: "User status updated successfully",
        life: 3000,
      });
    },
    onError: () => {
      toast.current.show({
        severity: "error",
        summary: "Error",
        detail: "Failed to update user",
        life: 3000,
      });
    },
  });

  const confirmDelete = (user) => {
    confirmDialog({
      message: `Delete "${user.fullName}"? This action cannot be undone.`,
      header: "Confirm Delete",
      icon: <TriangleAlertIcon />,
      accept: () =>
        remove({
          method: "delete",
          url: `/api/Admin/DeleteUser/${user.userId}`,
        }),
    });
  };

  const openEdit = (user) => {
    setSelectedUser(user);
    setEditVisible(true);
  };

  const updateStatus = (rowData, newStatusId) => {
    verifiy({
      method: "patch",
      url: `/api/Admin/VerifiyUser/${rowData.userId}`,
      data: {
        statusId: newStatusId,
        verificationStatusId: rowData.verificationStatusId ?? 1,
      },
      invalidate: [[queryKey]],
    });
  };

  const updateVerificationStatus = (rowData, newVerStatusId) => {
    verifiy({
      method: "patch",
      url: `/api/Admin/VerifiyUser/${rowData.userId}`,
      data: {
        statusId: rowData.statusId,
        verificationStatusId: newVerStatusId,
      },
      invalidate: [[queryKey]],
    });
  };

  if (verifing) {
    <Loader2 className="animate-spin" size={26} />;
    console.log("loadinggg");
  }

  // ── Templates ──

  const avatarTemplate = (row) => (
    <div className="flex items-center gap-3">
      <img
        src={row.imageUrl || "/fallback-avatar.png"}
        alt={row.fullName}
        className="w-9 h-9 rounded-full object-cover border border-gray-200 shadow-sm"
        onError={(e) => {
          e.target.src =
            "https://ui-avatars.com/api/?name=" +
            encodeURIComponent(row.fullName || "?") +
            "&background=003366&color=fff";
        }}
      />
      <div>
        <p className="font-semibold flex gap-2 text-gray-800 text-sm leading-tight">
          {row.fullName}{" "}
          {row.verificationStatus == "verified" && (
            <VerifiedIcon className="w-4 h-4 m-0 text-blue-500" />
          )}
        </p>
        <p className="text-gray-400 text-xs">{row.email}</p>
      </div>
    </div>
  );

  const statusTemplate = (row) => (
    <Tag
      value={row.status}
      severity={statusSeverity[row.status?.toLowerCase()]}
      className="text-lg capitalize"
    />
  );

  const actionsTemplate = (row) => (
    <div className="flex items-center gap-2">
      <Button
        variant="ghost"
        icon={PencilIcon}
        size="sm"
        className="rounded-full"
        onClick={() =>{ 
          openEdit(row) 
        }}
      ></Button>
      <Button
        variant="warning"
        icon={Trash2Icon}
        size="sm"
        className="rounded-full"
        onClick={() => confirmDelete(row)}
      ></Button>
    </div>
  );

  const header = (
    <div className="flex items-center justify-between flex-wrap gap-3">
      <span className="text-sm text-gray-500">
        Total: <strong className="text-gray-800">{data.length}</strong> records
      </span>
      <span className="p-input-icon-left">
        <i className="pi pi-search" />
        <input
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
          placeholder="Search..."
          className="w-full px-5 py-3 text-[#003366] bg-[#F8FAFC] border border-[#E2E8F0] focus:outline-none focus:border-[#003366] placeholder:text-[#94A3B8] transition-all rounded-full"
        />
      </span>
    </div>
  );

  const smallDropdownClass = "w-full custom-prime-dropdown";

  return (
    <>
      <Toast ref={toast} />
      <ConfirmDialog />
      {isLoading ? (
        <UsersTableSkeleton queryKey={queryKey} />
      ) : (
        <DataTable
          value={data}
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25, 50]}
          globalFilter={globalFilter}
          globalFilterFields={[
            "fullName",
            "email",
            "phone",
            "country",
            "userId",
          ]}
          header={header}
          emptyMessage="No records found."
          stripedRows
          className="text-md"
          style={{ minWidth: "100%" }}
          scrollable
        >
          <Column
            header="Id"
            field="userId"
            sortable
            sortField="userId"
            style={{ width: "6%" }}
            body={(rowData) => <p>#{rowData.userId}</p>}
          />
          <Column
            header="User"
            body={avatarTemplate}
            sortable
            sortField="fullName"
            style={{ width: "20%" }}
          />
          <Column field="phone" header="Phone" style={{ width: "15%" }} />
          <Column
            field="country"
            header="Country"
            sortable
            style={{ width: "10%" }}
          />

          {isTagOnly && (
            <Column
              header="Status"
              body={statusTemplate}
              sortField="status"
              style={{ width: "10%" }}
            />
          )}

          {isDropdown && (
            <Column
              header="Status"
              field="statusId"
              style={{ width: "15%" }}
              body={(rowData) => (
                <Dropdown
                  value={rowData.statusId}
                  options={statusOptions}
                  onChange={(e) => updateStatus(rowData, e.value)}
                  optionLabel="label"
                  optionValue="value"
                  className={smallDropdownClass}
                />
              )}
            />
          )}

          {isDropdown && (
            <Column
              header="Verification"
              field="verificationStatusId"
              style={{ width: "5%" }}
              body={(rowData) => (
                <Dropdown
                  value={rowData.verificationStatusId}
                  options={verifiyOptions}
                  onChange={(e) => updateVerificationStatus(rowData, e.value)}
                  optionLabel="label"
                  optionValue="value"
                  className={smallDropdownClass}
                />
              )}
            />
          )}

          {queryKey !== "admin-users" && (
            <Column
              header=""
              body={actionsTemplate}
              style={{ width: "20%" }}
              frozen
              alignFrozen="right"
            />
          )}
          {queryKey == "admin-users" && (
            <Column
              header="Role"
              field="Role"
              sortField="role"
              style={{ width: "10%" }}
              body={(rowData) => <p>{rowData.role}</p>}
            />
          )}
          {queryKey == "admin-users" && (
            <Column
              header="Joined Date"
              field="JoinedDate"
              style={{ width: "10%" }}
              body={(rowData) => {
                return (
                  <span>
                    {new Date(rowData.createdAt).toLocaleDateString()}
                  </span>
                );
              }}
            />
          )}
        </DataTable>
      )}

      <EditUserModal
        visible={editVisible}
        onHide={() => setEditVisible(false)}
        user={selectedUser}
        queryKey={queryKey}
      />
    </>
  );
}
