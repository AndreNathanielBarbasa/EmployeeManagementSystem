function EmployeeList({
  employees,
  onEdit,
  onDelete,
  deletingId,
}) {
  const handleDelete = (employee) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${employee.name}?`
    );

    if (confirmed) {
      onDelete(employee.id);
    }
  };

  if (employees.length === 0) {
    return (
      <div className="p-8 text-center">
        <p className="text-sm font-medium text-slate-700">
          No employees found
        </p>

        <p className="mt-1 text-sm text-slate-500">
          Add an employee to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[700px]">
        <thead className="bg-slate-50">
          <tr className="border-b border-slate-200">
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
              Employee
            </th>

            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
              Email
            </th>

            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
              Department
            </th>

            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
              Salary
            </th>

            <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500">
              Actions
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-200 bg-white">
          {employees.map((employee) => (
            <tr
              key={employee.id}
              className="transition hover:bg-slate-50"
            >
              {/* Employee */}
              <td className="whitespace-nowrap px-6 py-4">
                <div className="flex items-center gap-3">

                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-sm font-semibold text-sky-700">
                    {employee.name
                      .charAt(0)
                      .toUpperCase()}
                  </div>

                  <div>
                    <p className="text-sm font-medium text-slate-800">
                      {employee.name}
                    </p>

                    <p className="text-xs text-slate-500">
                      ID #{employee.id}
                    </p>
                  </div>

                </div>
              </td>

              {/* Email */}
              <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                {employee.email}
              </td>

              {/* Department */}
              <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                {employee.department}
              </td>

              {/* Salary */}
              <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-800">
                ₱{Number(employee.salary).toLocaleString()}
              </td>

              {/* Actions */}
              <td className="whitespace-nowrap px-6 py-4 text-right">
                <div className="flex justify-end gap-2">

                  <button
                    onClick={() => onEdit(employee)}
                    disabled={deletingId === employee.id}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(employee)}
                    disabled={deletingId === employee.id}
                    className="rounded-lg border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {deletingId === employee.id
                      ? "Deleting..."
                      : "Delete"}
                  </button>

                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;