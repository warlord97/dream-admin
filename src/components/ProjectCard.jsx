export default function ProjectCard({ project, onDelete, onEdit }) {
  return (
    <div className="border rounded-lg shadow p-4 flex flex-col">
      <img
        src={project.imageUrl}
        alt={project.title}
        className="h-40 w-full object-cover rounded"
      />
      <h3 className="text-lg font-semibold mt-2">{project.title}</h3>
      <p className="text-gray-600">{project.location}</p>
      <p className="text-gray-800 font-bold">{project.price}</p>
      <span className="bg-blue-100 text-blue-600 text-sm px-2 py-1 rounded mt-2">
        {project.type}
      </span>
      <p className="text-gray-800 font-bold">{project.propertyType}</p>
      <div className="flex gap-2 mt-3">
        <button
          onClick={() => onEdit(project)}
          className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(project._id)}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
