import { useEffect, useRef, useState } from "react";
import EmployeeList from "./components/EmployeeList";
import EmployeeForm from "./components/EmployeeForm";

function App() {
  const [employees, setEmployees] = useState([]);
  const [employeeToEdit, setEmployeeToEdit] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  // References for automatic scrolling
  const formRef = useRef(null);
  const employeesRef = useRef(null);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/employees`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch employees.");
        }

        return response.json();
      })
      .then((data) => {
        setEmployees(data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const handleEmployeeAdded = (employee) => {
    setEmployees((currentEmployees) => [
      ...currentEmployees,
      employee,
    ]);

    // After adding, return to employee management
    setTimeout(() => {
      employeesRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  const handleEdit = (employee) => {
    setEmployeeToEdit(employee);

    // Scroll to the form after React updates it
    setTimeout(() => {
      formRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  const handleEmployeeUpdated = (updatedEmployee) => {
    setEmployees((currentEmployees) =>
      currentEmployees.map((employee) =>
        employee.id === updatedEmployee.id
          ? updatedEmployee
          : employee
      )
    );

    setEmployeeToEdit(null);

    // Return to employee management after saving
    setTimeout(() => {
      employeesRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  const handleCancelEdit = () => {
    setEmployeeToEdit(null);

    // Return to employee management
    setTimeout(() => {
      employeesRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  const handleDelete = async (id) => {
    setDeletingId(id);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/employees/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete employee.");
      }

      setEmployees((currentEmployees) =>
        currentEmployees.filter(
          (employee) => employee.id !== id
        )
      );
    } catch (error) {
      console.error(error);
      alert("Failed to delete employee. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-sky-600">
            Employee Management System
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your organization's employees
          </p>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">

        {/* Employee Form */}
        <section
          ref={formRef}
          className="scroll-mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <h2 className="text-base font-semibold text-slate-800">
            {employeeToEdit
              ? "Edit Employee"
              : "Add Employee"}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {employeeToEdit
              ? "Update the employee information below."
              : "Enter the employee information below."}
          </p>

          <div className="mt-6">
            <EmployeeForm
              employeeToEdit={employeeToEdit}
              onEmployeeAdded={handleEmployeeAdded}
              onEmployeeUpdated={handleEmployeeUpdated}
              onCancelEdit={handleCancelEdit}
            />
          </div>
        </section>

        {/* Employee Management */}
        <section
          ref={employeesRef}
          className="scroll-mt-6 rounded-xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="border-b border-slate-200 px-6 py-5">
            <h2 className="text-base font-semibold text-slate-800">
              Employees
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Total employees: {employees.length}
            </p>
          </div>

          <EmployeeList
            employees={employees}
            onEdit={handleEdit}
            onDelete={handleDelete}
            deletingId={deletingId}
          />
        </section>

      </main>
    </div>
  );
}

export default App;