import { useState } from "react";
import UserForm from "../components/UserForm";
import type { User } from "../types/user";
import { useUsers } from "../hooks/users/useUsers";

function UserPages() {
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const { data, isLoading, error } = useUsers();

 if (isLoading) {
  return (
    <p
      role="status"
      aria-live="polite"
    >
      Loading users...
    </p>
  );
}

if (error) {
  return (
    <p role="alert">
      Failed to load users.
    </p>
  );
}

if (!data) {
  return <p>No data available.</p>;
}

  return (
    <section>
      <h1>Users List</h1>
      <ul>
        {data.users.map((user: User) => (
          <li key={user.id}>
            {user.firstName} {user.lastName}
            <button
             aria-label={`Edit ${user.firstName}`}
              onClick={() => {
                setEditingUser(user);
              }}
            >
              📝
            </button>
            {/* <button onClick={handleDeleteUser}>❌</button> */}
          </li>
        ))}
      </ul>
      <button
        onClick={() => {
          setEditingUser(null);
        }}
      >
        Add New User
      </button>
    {editingUser ? (
  <UserForm mode="edit" user={editingUser} />
) : (
  <UserForm mode="add" />
)}
    </section>
  );
}

export default UserPages;
