
import { useEffect, useState } from "react";
import EventForm from "./components/EventForm.jsx";
import AuthForm from "./components/AuthForm.jsx";
import { api } from "./api.js";
import AdminPanel from "./components/AdminPanel.jsx";

function App() {
  const [events, setEvents] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState("");

  // Load events
  useEffect(() => {
    async function loadEvents() {
      try {
        const data = await api("/api/events");
        setEvents(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadEvents();
  }, []);

  // Check whether a user is already logged in
  useEffect(() => {
    async function checkUser() {
      try {
        const currentUser = await api("/api/auth/me");
        setUser(currentUser);
      } catch {
        setUser(null);
      } finally {
        setChecking(false);
      }
    }

    checkUser();
  }, []);

  function handleCreated(newEvent) {
    setEvents((prev) => [...prev, newEvent]);
  }

  async function handleDelete(id) {
    setError("");

    try {
      await api(`/api/events/${id}`, {
        method: "DELETE"
      });

      setEvents((prev) =>
        prev.filter((event) => event.id !== id)
      );
    } catch (err) {
      if (err.status === 401) {
        setUser(null);
      }

      setError(err.message);
    }
  }

  async function handleLogout() {
  try {
    await api("/api/auth/logout", {
      method: "POST"
    });

    setUser(null);
    setError("");
  } catch (err) {
    setError(err.message);
  }
}

  return (
    <main>
      <h1>Campus Events</h1>

      {checking ? (
        <p>Checking authentication...</p>
      ) : user ? (
        <>
          <header>
            <p>
              Logged in as <strong>{user.email}</strong>
              {" "}({user.role})
            </p>

            <button onClick={handleLogout}>
              Log out
            </button>
          </header>

          <EventForm
            onCreated={handleCreated}
            onUnauthorized={() => setUser(null)}
          />
          {user.role === "admin" && <AdminPanel />}
        </>
      ) : (
        <AuthForm onLogin={setUser} />
      )}

      {loading && <p>Loading events...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && events.length === 0 && (
        <p>No events yet.</p>
      )}

      <ul className="events">
        {events.map((event) => (
          <li key={event.id}>
            <span>
              <strong>{event.title}</strong>
              <br />
              <small>
                {event.date} · {event.place}
              </small>
            </span>

            {user &&
              (user.role === "admin" ||
                event.ownerId === user.id) && (
                <button onClick={() => handleDelete(event.id)}>
                  Delete
                </button>
              )}
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;
