import { useParams, useNavigate } from "react-router-dom";
import eventsData from "../data/eventsdata";

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
const Item =
  "text-2xl my-6 w-[8rem] relative cursor-pointer after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:bg-gradient-to-r after:from-amber-800 after:to-yellow-500 after:opacity-80 hover:after:opacity-100 after:transition-opacity after:duration-300";

  const event = eventsData.find((e) => e.id === id);

  if (!event) {
    return <p className="p-6">Event not found</p>;
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
    <div className="mx-[2rem] overflow-x-hidden">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-4 text-sm text-gray-600 hover:underline"
      >
        ← Back
      </button>

      {/* Title */}
      <div className="mb-4 flex">
        <h1 className="text-4xl font-bold">{event.title}</h1>
        <div className="w-[2rem] h-[2rem] bg-green-300 ml-4"></div>
      </div>

      {/* Description */}
      <h2 className={Item}>Description</h2>
      {/* Right Image Placeholder */}
      <div className="flex justify-between h-fit">
        <p className="text-gray-700">{event.description}</p>
        <div className="bg-yellow-100 w-[12rem] h-[15rem] rounded mr-8"></div>
      </div>
      

      {/* Timeline */}
      <div className="mb-6 flex flex-col ">
        <h2 className={Item}>Timeline</h2>
        <div className="bg-yellow-200 p-4 rounded flex text-[1.2rem] font-medium justify-evenly">
          <span>📅  {event.date}</span>
          <span>⏰  {event.time}</span>
          <span>📍   {event.venue}</span>
        </div>
      </div>

      {/* Related Posts */}
      <div>
        <h2 className="font-semibold mb-3">Related Posts</h2>
        <div className="flex gap-4">
          <div className="w-16 h-16 rounded-full bg-yellow-200"></div>
          <div className="w-16 h-16 rounded-full bg-yellow-200"></div>
          <div className="w-16 h-16 rounded-full bg-yellow-200"></div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default EventDetails;
