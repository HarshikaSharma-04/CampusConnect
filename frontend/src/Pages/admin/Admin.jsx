import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Admin = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);

  const token = localStorage.getItem("token");

  const fetchEvents = async () => {
    const res = await fetch("http://localhost:8080/api/events", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setEvents(data);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const deleteEvent = async (id) => {
    await fetch(`http://localhost:8080/api/events/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchEvents();
  };

  const completeEvent = async (id) => {
    await fetch(`http://localhost:8080/api/events/${id}/complete`, {
      method: "PATCH",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchEvents();
  };

  const notifyEvent = async (id) => {
    await fetch(`http://localhost:8080/api/events/${id}/notify`, {
      method: "PATCH",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchEvents();
  };

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 relative">
        <h1 className="text-2xl font-bold w-full text-center">
          Committee Dashboard
        </h1>

        <div
          onClick={() => navigate("/admin/profile")}
          className="cursor-pointer bg-yellow-400 w-10 h-10 rounded-full flex items-center justify-center absolute right-6"
        >
          👤
        </div>
      </div>

      {/* Add Event */}
      <div className="flex justify-end mb-4">
        <button
          onClick={() => navigate("/admin/add-event")}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Add Event +
        </button>
      </div>

      {/* Table */}
      <div className="bg-yellow-200 p-4 rounded-lg">
        <div className="grid grid-cols-9 font-semibold mb-3 text-sm">
          <p>Status</p>
          <p>Date</p>
          <p>Venue</p>
          <p>Title</p>
          <p className="col-span-2">Description</p>
          <p>Tags</p>
          <p>Actions</p>
        </div>

        {events.map((event) => (
          <div
            key={event._id}
            className="grid grid-cols-9 items-center bg-yellow-100 p-3 rounded mb-3 text-sm"
          >
            <p>{event.status}</p>
            <p>{event.date}</p>
            <p>{event.venue}</p>
            <p className="font-semibold">{event.title}</p>

            <p className="col-span-2 text-gray-700">
              {event.description}
            </p>

            <p>{event.tags}</p>

            <div className="flex gap-2 text-xs">
              <button
                onClick={() => navigate(`/admin/edit/${event._id}`)}
                className="text-blue-600"
              >
                Edit
              </button>

              <button
                onClick={() => deleteEvent(event._id)}
                className="text-red-600"
              >
                Delete
              </button>

              {event.status === "Upcoming" && (
                <button
                  onClick={() => completeEvent(event._id)}
                  className="text-green-600"
                >
                  Complete
                </button>
              )}

              {!event.notified && (
                <button
                  onClick={() => notifyEvent(event._id)}
                  className="text-purple-600"
                >
                  Notify
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;
