import React from "react";
import { User } from "../types";

type UserListProps = {
  users: User[];
};

export const UserList: React.FC<UserListProps> = ({ users }) => {
  return (
    <div>
      <h3>User List</h3>
      {users.map((u) => (
        <div key={u.id} className="card-item">
          <p>
            <strong>{u.name}</strong> {u.age && `(${u.age})`}
          </p>
          {u.address && (
            <small>
              {u.address.city}, {u.address.country}
            </small>
          )}
        </div>
      ))}
    </div>
  );
};
