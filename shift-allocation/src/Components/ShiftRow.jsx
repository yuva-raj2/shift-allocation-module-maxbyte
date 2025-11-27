import React from "react";
export default function ShiftRow({ employee, shifts, selected, onSelect,days}) {
  return (
    <tr className="border-b">
      <td className="p-2">{employee.employeeId}</td>
      <td className="p-2">{employee.name}</td>

      {shifts.map((shift) => (
        <td key={shift.shiftId} className="text-center p-2">
          <input
            type="checkbox"
            checked={selected === shift.shiftId}
            onChange={() => onSelect(employee.employeeId, shift.shiftId)}
            className="w-4 h-4"
          />
        </td>
      ))}
      <td className="p-2">{days}</td>
    </tr>
  );
}
