import { useState } from "react";
import { Pencil } from "lucide-react";

const AdminProfile = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", role: "" });
    setImage(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-[#FFBF00]/60 w-full max-w-2xl rounded-lg shadow p-8 flex flex-col items-center gap-6 shadow-2xl"
      >
        

        {/* Profile Image */}
        <div className="relative">
          <div className="w-32 h-32 rounded-full bg-white overflow-hidden shadow-2xl">
            {image && (
              <img
                src={image}
                alt="profile"
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <label className="absolute bottom-[0rem] right-[-1.2rem] bg-[#FFBF00] p-1 rounded shadow cursor-pointer">
            <Pencil size={16} />
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
          </label>
        </div>

        {/* Inputs */}
        <input
          type="text"
          name="name"
          placeholder="Committee Name"
          value={formData.name}
          onChange={handleChange}
          className="w-3/4 bg-white  px-4 py-3 rounded focus:outline-none"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-3/4 bg-white  px-4 py-3 rounded focus:outline-none"
        />

        <input
          type="text"
          name="role"
          placeholder="Role"
          value={formData.role}
          onChange={handleChange}
          className="w-3/4 bg-white  px-4 py-3 rounded focus:outline-none"
        />

        {/* Buttons */}
        <div className="flex gap-4 mt-4">
          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-2 rounded"
          >
            Save
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="bg-red-500 hover:bg-red-600 text-white px-8 py-2 rounded"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminProfile;
