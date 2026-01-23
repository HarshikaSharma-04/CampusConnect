import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const UpdateEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    date: "",
    venue: "",
    description: "",
    tags: "",
    status: "Upcoming",
  });

  useEffect(() => {
    
    // Mock data for now
    setFormData({
      title: "HackPrep 6.0",
      date: "2026-01-25",
      venue: "DJSCE Canteen",
      description: "A hands-on workshop for hackathon prep.",
      tags: "Workshop",
      status: "Upcoming",
    });
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Updated Event:", formData);


    navigate("/admin");
  };

  return (
    <div className="min-h-screen p-6 flex justify-center">
      <div className="bg-yellow-100 p-6 rounded-lg w-full max-w-xl">
        <h2 className="text-2xl font-bold mb-4 text-center">Update Event</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="title"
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
            value={formData.venue}
            onChange={handleChange}
            className="w-full p-2 rounded border"
            required
          />

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full p-2 rounded border"
            rows="4"
            required
          />

          <input
            type="text"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            className="w-full p-2 rounded border"
          />

          {/* Status */}
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full p-2 rounded border"
          >
            <option value="Upcoming">Upcoming</option>
            <option value="Completed">Completed</option>
          </select>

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
              Update Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateEvent;
