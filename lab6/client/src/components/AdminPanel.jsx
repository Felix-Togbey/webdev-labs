
import { useEffect, useState } from "react";
import { api } from "../api.js";

function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadUsers() {
      try {
        const data = await api("/api/admin/users");
        setUsers(data);
      } catch (err) {
        setError(err.message);
      }
    }

    loadUsers();
  }, []);

  return (
    <section>
      <h2>Registered Users</h2>

      {error && <p className="error">{error}</p>}

      <table>
        <thead>
          <tr>
            <th>Email</th>
            <th>Role</th>
            <th>Events</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>{user.eventCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default AdminPanel;
