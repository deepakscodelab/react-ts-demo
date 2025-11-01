import React, { useState } from "react";
import { Employee } from "../types";

type EmployeeListProps = {
  employees: Employee[];
};

export const EmployeeList: React.FC<EmployeeListProps> = ({ employees }) => {
  const [minSalary, setMinSalary] = useState<number>(0);

  const filtered = employees.filter((e) => e.salary >= minSalary);

  return (
    <div>
      <h3>Employees</h3>
      <input
        type="number"
        placeholder="Min Salary"
        onChange={(e) => setMinSalary(Number(e.target.value))}
      />
      <ul>
        {filtered.map((e) => (
          <li key={e.id}>
            {e.name} — {e.department} — ₹{e.salary}
          </li>
        ))}
      </ul>
    </div>
  );
};
