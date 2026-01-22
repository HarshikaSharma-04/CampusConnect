import { useState } from "react";
import { useNavigate } from "react-router-dom";
import eventsData from "../data/eventsdata";




const EventPage = () => {

  const navigate = useNavigate();
  //  Dummy Data
  const events = eventsData;

  // States
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [timeline, setTimeline] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  // Filtering Logic
  const filteredEvents = events.filter((event) => {
    const matchSearch = event.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || event.category === category;

    const matchTimeline =
      timeline === "All" || event.status === timeline;

    return matchSearch && matchCategory && matchTimeline;
  });

  return (
    <div className="relative p-6 flex items-center flex-col">
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-6 gap-8">
        {/* Search */}
        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-4 py-2 rounded w-[25rem]"
        />
        
        {/* Add Filter Button */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="border px-3 py-2 rounded bg-yellow-200 hover:bg-[#FFBF00] transition"
        >
          Add Filter
        </button>
      </div>

      {/* Overlay */}
      {showFilters && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowFilters(false)}
        ></div>
      )}

      {/* Floating Filter Panel */}
      {showFilters && (
        <div className="absolute right-[20rem] top-20 w-64 bg-yellow-100 border rounded-lg shadow-lg p-4 z-50">
          <h3 className="font-bold mb-3">Filters</h3>

          {/* Timeline */}
          <div className="mb-4">
            <p className="font-semibold text-sm mb-1">Timeline</p>
            <select
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className="w-full border px-2 py-1 rounded"
            >
              <option value="All">All</option>
              <option value="upcoming">Upcoming</option>
              <option value="completed">Past</option>
            </select>
          </div>

          {/* Category */}
          <div>
            <p className="font-semibold text-sm mb-1">Category</p>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border px-2 py-1 rounded"
            >
              <option value="All">All</option>
              <option value="Workshop">Workshop</option>
              <option value="Fest">Fest</option>
              <option value="Quiz">Quiz</option>
            </select>
          </div>
        </div>
      )}

      {/* Events List */}
      <div className="space-y-6 mt-8 flex items-center justify-center flex-col">
        {filteredEvents.length === 0 && (
          <p className="text-gray-500">No events found</p>
        )}

        {filteredEvents.map((event) => (
          <div
            key={event.id}
            onClick={() => navigate(`/events/${event.id}`)}
            className="bg-[#EBC144]/52 rounded-xl p-6 flex items-center justify-between w-[40rem] cursor-pointer hover:shadow-lg transition"
          >
            {/* Date & Time */}
            <div className="text-sm font-semibold">
              <p>{event.date}</p>
              <p>{event.time}</p>
            </div>
            <div className="bg-white h-[5rem] w-[5rem]">

            </div>
            {/* Event Info */}
            <div>
              <h2 className="text-xl font-bold">{event.title}</h2>
              <p className="text-sm text-gray-700">
                {event.committee} • {event.category}
              </p>
            </div>

            {/* RSVP */}
            {event.status === "upcoming" ? (
           <button
            onClick={(e) => {
            e.stopPropagation();
            alert(`RSVP for ${event.title}`);
            }}
           className="bg-[#FFBF00] text-white px-4 py-2 rounded hover:shadow-lg transition"
           >
           RSVP
           </button>
           ) : (
           <span className="text-gray-500 text-sm font-semibold">
           Completed
        </span>
)}

          </div>
        ))}
      </div>
    </div>
  );
};

export default EventPage;
