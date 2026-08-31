import { useEffect, useState } from "react";

function EmployeeForm({
  employeeToEdit,
  onEmployeeAdded,
  onEmployeeUpdated,
  onCancelEdit,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [salary, setSalary] = useState("");

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (employeeToEdit) {
      setName(employeeToEdit.name);
      setEmail(employeeToEdit.email);
      setDepartment(employeeToEdit.department);
      setSalary(employeeToEdit.salary);
    } else {
      setName("");
      setEmail("");
      setDepartment("");
      setSalary("");
    }

    setErrors({});
  }, [employeeToEdit]);

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Name is required.";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!department.trim()) {
      newErrors.department = "Department is required.";
    }

    if (!salary) {
      newErrors.salary = "Salary is required.";
    } else if (Number(salary) <= 0) {
      newErrors.salary = "Salary must be greater than 0.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Stop if validation fails
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      if (employeeToEdit) {
        const response = await fetch(
          `http://localhost:5187/api/employees/${employeeToEdit.id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              id: employeeToEdit.id,
              name: name.trim(),
              email: email.trim(),
              department: department.trim(),
              salary: Number(salary),
            }),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to update employee.");
        }

        const updatedEmployee = {
          id: employeeToEdit.id,
          name: name.trim(),
          email: email.trim(),
          department: department.trim(),
          salary: Number(salary),
        };

        onEmployeeUpdated(updatedEmployee);
      } else {
        const response = await fetch(
          "http://localhost:5187/api/employees",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              name: name.trim(),
              email: email.trim(),
              department: department.trim(),
              salary: Number(salary),
            }),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to add employee.");
        }

        const newEmployee = await response.json();

        onEmployeeAdded(newEmployee);

        setName("");
        setEmail("");
        setDepartment("");
        setSalary("");
        setErrors({});
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

        {/* Name */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            disabled={loading}
            className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition focus:ring-2 disabled:bg-slate-100 ${
              errors.name
                ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                : "border-slate-300 focus:border-sky-500 focus:ring-sky-500/20"
            }`}
            placeholder="Enter employee name"
          />

          {errors.name && (
            <p className="mt-1 text-xs text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Email
          </label>

          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            disabled={loading}
            className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition focus:ring-2 disabled:bg-slate-100 ${
              errors.email
                ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                : "border-slate-300 focus:border-sky-500 focus:ring-sky-500/20"
            }`}
            placeholder="Enter employee email"
          />

          {errors.email && (
            <p className="mt-1 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        {/* Department */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Department
          </label>

          <input
            type="text"
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
            disabled={loading}
            className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition focus:ring-2 disabled:bg-slate-100 ${
              errors.department
                ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                : "border-slate-300 focus:border-sky-500 focus:ring-sky-500/20"
            }`}
            placeholder="Enter department"
          />

          {errors.department && (
            <p className="mt-1 text-xs text-red-600">
              {errors.department}
            </p>
          )}
        </div>

        {/* Salary */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Salary
          </label>

          <input
            type="number"
            value={salary}
            onChange={(event) => setSalary(event.target.value)}
            disabled={loading}
            min="1"
            className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition focus:ring-2 disabled:bg-slate-100 ${
              errors.salary
                ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                : "border-slate-300 focus:border-sky-500 focus:ring-sky-500/20"
            }`}
            placeholder="Enter salary"
          />

          {errors.salary && (
            <p className="mt-1 text-xs text-red-600">
              {errors.salary}
            </p>
          )}
        </div>

      </div>

      {/* Buttons */}
      <div className="flex gap-3">

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading
            ? employeeToEdit
              ? "Saving..."
              : "Adding..."
            : employeeToEdit
              ? "Save Changes"
              : "Add Employee"}
        </button>

        {employeeToEdit && (
          <button
            type="button"
            onClick={onCancelEdit}
            disabled={loading}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancel
          </button>
        )}

      </div>

    </form>
  );
}

export default EmployeeForm;