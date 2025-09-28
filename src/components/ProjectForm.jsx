import { useState, useEffect } from "react";
import API from "../api/api";

export default function ProjectForm({ onClose, onSuccess, project }) {
  const [title, setTitle] = useState(project?.title || "");
  const [location, setLocation] = useState(project?.location || "");
  const [price, setPrice] = useState(project?.price || "");
  const [type, setType] = useState(project?.type || "Commercial");
  const [propertyType, setPropertyType] = useState(project?.propertyType || "");
  const [image, setImage] = useState(null);

  useEffect(() => {
    if (project) {
      setTitle(project.title);
      setLocation(project.location);
      setPrice(project.price);
      setType(project.type);
      setPropertyType(project.propertyType);
    }
  }, [project]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("location", location);
      formData.append("price", price);
      formData.append("type", type);
      formData.append("propertyType", propertyType);
      if (image) formData.append("image", image);

      if (project) {
        // Update
        await API.put(`/project/${project._id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        // Create
        await API.post("/project", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      onSuccess();
      onClose();
    } catch (err) {
      alert(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-lg w-96"
      >
        <h2 className="text-xl font-bold mb-4">
          {project ? "Edit Project" : "Add Project"}
        </h2>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 w-full mb-3 rounded"
          required
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="border p-2 w-full mb-3 rounded"
          required
        />
        <input
          type="text"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border p-2 w-full mb-3 rounded"
          required
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border p-2 w-full mb-3 rounded"
        >
          <option value="Commercial">Commercial</option>
          <option value="Residential">Residential</option>
          <option value="Plot">Plot</option>
        </select>
        <input
          type="text"
          placeholder="Property Type"
          value={propertyType}
          onChange={(e) => setPropertyType(e.target.value)}
          className="border p-2 w-full mb-3 rounded"
          required
        />
        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          className="mb-3"
        />
        <div className="flex justify-between">
          <button
            type="button"
            onClick={onClose}
            className="bg-gray-400 px-4 py-2 rounded text-white"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-blue-600 px-4 py-2 rounded text-white"
          >
            {project ? "Update" : "Create"}
          </button>
        </div>
      </form>
    </div>
  );
}
