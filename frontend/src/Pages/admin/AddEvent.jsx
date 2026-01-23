import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddEvent = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    date: "",
    venue: "",
    description: "",
    tags: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Event Added:", formData);
    

    navigate("/admin");
  };

  return (
    <div className="min-h-screen p-6 flex justify-center">
      <div className="bg-yellow-100 p-6 rounded-lg w-full max-w-xl">
        <h2 className="text-2xl font-bold mb-4 text-center">Add New Event</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="title"
            placeholder="Event Title"
            value={formData.title}
            onChange={handleChange}
            className="w-full p-2 rounded border"
            required
          />

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full p-2 rounded border"
            required
          />

          <input
            type="text"
            name="venue"
            placeholder="Venue"
            value={formData.venue}
            onChange={handleChange}
            className="w-full p-2 rounded border"
            required
          />

          <textarea
            name="description"
            placeholder="Event Description"
            value={formData.description}
            onChange={handleChange}
            className="w-full p-2 rounded border"
            rows="4"
            required
          />

          <input
            type="text"
            name="tags"
            placeholder="Tags (Workshop, Seminar...)"
            value={formData.tags}
            onChange={handleChange}
            className="w-full p-2 rounded border"
          />

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => navigate("/admin")}
              className="px-4 py-2 bg-gray-300 rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-black text-white rounded"
            >
              Add Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEvent;
