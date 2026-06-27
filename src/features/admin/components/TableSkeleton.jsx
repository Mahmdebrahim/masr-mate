import { Skeleton } from "primereact/skeleton";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

const UsersTableSkeleton = ({ queryKey }) => {
  const isTagOnly = ["admin-users", "admin-tourists"].includes(queryKey);
  const isDropdown = ["admin-companions", "admin-tourguides"].includes(
    queryKey,
  );

  return (
    <DataTable
      value={Array.from({ length: 10 })}
      stripedRows
      className="text-md"
      style={{ minWidth: "100%" }}
      scrollable
      paginator={false}
    >
      {/* Id Column */}
      <Column
        header="Id"
        style={{ width: "3%" }}
        body={() => <Skeleton height="1rem" width="30px" />}
      />

      {/* User Column */}
      <Column
        header="User"
        style={{ width: "25%" }}
        body={() => (
          <div className="flex items-center gap-3">
            <Skeleton shape="circle" size="2.25rem" />
            <div className="flex flex-col gap-1.5">
              <Skeleton height="0.875rem" width="7rem" />
              <Skeleton height="0.75rem" width="9rem" />
            </div>
          </div>
        )}
      />

      {/* Phone Column */}
      <Column
        header="Phone"
        style={{ width: "15%" }}
        body={() => <Skeleton height="1rem" width="90px" />}
      />

      {/* Country Column */}
      <Column
        header="Country"
        style={{ width: "10%" }}
        body={() => <Skeleton height="1rem" width="70px" />}
      />

      {/* Status - admin-users: Tag | others: Dropdown */}
      {isTagOnly && (
        <Column
          header="Status"
          style={{ width: "10%" }}
          body={() => (
            <Skeleton height="1.6rem" width="75px" borderRadius="20px" />
          )}
        />
      )}

      {isDropdown && (
        <Column
          header="Status"
          style={{ width: "15%" }}
          body={() => <Skeleton height="2rem" width="120px" />}
        />
      )}
      {isDropdown && (
        <Column
          header="Verification"
          style={{ width: "5%" }}
          body={() => <Skeleton height="2rem" width="120px" />}
        />
      )}

      {/* Actions Column */}
      <Column
        header=""
        style={{ width: "20%" }}
        frozen
        alignFrozen="right"
        body={() => (
          <div className="flex items-center gap-2">
            <Skeleton shape="circle" size="1.75rem" />
            <Skeleton shape="circle" size="1.75rem" />
          </div>
        )}
      />
    </DataTable>
  );
};

export default UsersTableSkeleton;
