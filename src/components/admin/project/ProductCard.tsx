import { useNavigate } from 'react-router-dom';
import { RoomType } from 'src/core/types/user.type';

interface Props {
  project: RoomType;
}

export default function ProjectCard({ project }: Props) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/projects/${project.id}`); // This route will show project details (like sprints)
  };

  return (
    <div
      onClick={handleClick}
      className="cursor-pointer rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-lg hover:-translate-y-1"
    >
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-semibold text-gray-800">{project.name}</h3>
        <span
          className={`text-xs px-2 py-1 rounded-full ${
            project.priority === 'HIGH'
              ? 'bg-red-100 text-red-700'
              : project.priority === 'MEDIUM'
              ? 'bg-yellow-100 text-yellow-700'
              : 'bg-green-100 text-green-700'
          }`}
        >
          {project.priority}
        </span>
      </div>

      <p className="mt-2 text-sm text-gray-600">Status: {project.status}</p>
      <p className="mt-1 text-xs text-gray-500">
        Created: {new Date(project.created).toLocaleDateString()}
      </p>
    </div>
  );
}
