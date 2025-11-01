import React from "react";
import { UserList } from "./components/UserList";
import { EmployeeList } from "./components/EmployeeList";
import { Card } from "./components/Card";
import { Button } from "./components/Button";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { useFetch } from "./hooks/useFetch";
import { User } from "./types";

function Dashboard() {
  const { theme, toggleTheme } = useTheme();

  const users: User[] = [
    { id: 1, name: "Deepak", age: 28, address: { city: "Delhi", country: "India" } },
    { id: 2, name: "Sara" },
  ];

  const employees = [
    { id: 1, name: "Amit", department: "Engineering", salary: 95000 },
    { id: 2, name: "Riya", department: "Design", salary: 75000 },
  ];

  const fetchedUsers = useFetch<User[]>("https://jsonplaceholder.typicode.com/users");

  return (
    <div>
      <h2 style={{ marginTop: 0 }}>Dashboard ({theme} mode)</h2>
      <Button label="Toggle Theme" onClick={toggleTheme} />
      <Card title="Local Users">
        <UserList users={users} />
      </Card>
      <Card title="Employees">
        <EmployeeList employees={employees} />
      </Card>
      <Card title="Fetched Users (API)">
        {fetchedUsers ? (
          fetchedUsers.slice(0, 3).map((u) => <p key={u.id}>{u.name}</p>)
        ) : (
          <p>Loading...</p>
        )}
      </Card>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  );
}
