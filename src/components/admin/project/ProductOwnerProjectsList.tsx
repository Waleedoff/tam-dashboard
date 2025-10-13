// src/components/admin/project/ProjectsList.tsx
import { PlusCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { RoomType } from 'src/core/types/user.type';

interface Props {
  projects: RoomType[];
  loading: boolean;
  onCreateClick: () => void;
}

export default function ProjectsList({ projects, loading, onCreateClick }: Props) {
  const navigate = useNavigate();

  if (loading) {
    return <p className="text-center mt-10 text-gray-500">Loading projects...</p>;
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-tamPurple-tam">My Projects</h1>
        <button
          onClick={onCreateClick}
          className="flex items-center gap-2 px-4 py-2 bg-tamPurple-tam text-white rounded-lg hover:bg-tamPurple-tam/80"
        >
          <PlusCircle size={18} /> Create Project
        </button>
      </div>

      {/* Projects Grid */}
      {projects.length === 0 ? (
        <p className="text-center text-gray-400">No projects found</p>
      ) : (
        <div className="mx-auto max-w-7xl px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {projects.map((project) => (
            <div
              key={project.id}
              className="cursor-pointer rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-lg hover:border-tamPurple-tam transition-all duration-200"
              onClick={() => navigate(`/projects/${project.id}`)}
            >
              <h4 className="text-lg font-bold text-tamPurple-tam">
                {project.name}
              </h4>
              <p className="mt-2 text-sm text-gray-500">Priority: {project.priority}</p>
              <p className="text-sm text-gray-500">Status: {project.status}</p>
              <p className="mt-3 text-xs text-gray-400">
                Created: {new Date(project.created).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
