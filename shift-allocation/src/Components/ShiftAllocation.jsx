import { useEffect, useState } from "react";
import api from "../Services/api";
import ShiftRow from "./ShiftRow";
import toast from "react-hot-toast";

export default function ShiftAllocation() {
  const [employees, setEmployees] = useState([]);
  const [shifts, setShifts] = useState([]);
  const [selected, setSelected] = useState({});
  const [search, setSearch] = useState("");
  const [days,setDays]=useState("");
  useEffect(() => {
    api.getEmployees().then(setEmployees);
    api.getShifts().then(setShifts);
  }, []);

  const handleSelect = (empId, shiftId) => {
    setSelected({ ...selected, [empId]: shiftId });
  };

  const handleSubmit = () => {
    const payload = {
      date: new Date().toISOString().split("T")[0],
      allocations: Object.entries(selected).map(([id, shift]) => ({
        employeeId: id,
        shiftId: shift,
      })),
    };

    api
      .submitAllocation(payload)
      .then(() => toast.success("Shift allocation saved!"))
      .catch(() => toast.error("Error saving allocations."));
  };

  const filtered = employees.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  // ADD NEW EMPLOYEE FROM SEARCH
const handleAddEmployee = () => {
  if (search.trim().length < 2) {
    toast.error("Enter at least 2 letters");
    return;
  }

  const newEmployee = {
    employeeId: "E" + Date.now(),  // unique ID
    name: search,
    department: "General"
  };

  api.addEmployee(newEmployee)
    .then((savedEmp) => {
      setEmployees((prev) => [...prev, savedEmp]);  // UPDATE UI
      setSearch(""); // Clear search bar
      toast.success(`${savedEmp.name} added!`);
    })
    .catch(() => toast.error("Failed to add employee"));
};

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Shift Allocation</h1>

      {/* SEARCH BAR */}
      <input
        type="text"
        placeholder="Search employee..."
        className="p-2 border rounded mb-2 w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* SHOW ADD OPTION ONLY WHEN NO MATCHES */}
      {filtered.length === 0 && search.trim() !== "" && (
  <div
    onClick={handleAddEmployee}
    className="bg-green-100 border border-green-400 p-2 mb-4 rounded cursor-pointer hover:bg-green-200"
  >
    ➕ Add "<b>{search}</b>" as new employee
  </div>
)}


      {/* EMPLOYEE TABLE */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2">ID</th>
            <th className="p-2">Name</th>
            {shifts.map((s) => (
              <th key={s.shiftId} className="p-2">
                {s.shiftName}
              </th>
            ))}
            <th className="p-2">Date</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((emp) => (
            <ShiftRow  days={emp.date}
              key={emp.employeeId}
              employee={emp}
              shifts={shifts}
              selected={selected[emp.employeeId]}
              onSelect={handleSelect}
            />
          ))}
        </tbody>
      </table>

      <button
        onClick={handleSubmit}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Submit Allocation
      </button>
    </div>
  );
}
