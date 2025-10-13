// src/components/admin/sprint/ProjectSprintsList.tsx
import { Clock } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { SprintType } from 'src/core/types/user.type';

interface Props {
  sprints: SprintType[];
  loading: boolean;
}

export default function ProjectSprintsList({ sprints, loading }: Props) {
  const navigate = useNavigate();
  const { roomId } = useParams(); // نجيبه عشان نمرره في الرابط

  if (loading) {
    return <p className="text-center mt-10 text-gray-500">Loading sprints...</p>;
  }

  if (sprints.length === 0) {
    return <p className="text-center mt-10 text-gray-400">No sprints found.</p>;
  }

  return (
<div className="mx-auto max-w-7xl px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
{sprints.map((sprint) => (
        <div
          key={sprint.id}
          className="group cursor-pointer rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-lg hover:border-tamPurple-tam transition-all duration-200"
          onClick={() => navigate(`/projects/${roomId}/sprints/${sprint.id}/user-stories`)}
        >
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-bold text-tamPurple-tam group-hover:underline">
              {sprint.name}
            </h4>
            <span
              className={`px-2 py-1 text-xs rounded-full ${
                sprint.status === 'PLANNED'
                  ? 'bg-yellow-100 text-yellow-800'
                  : sprint.status === 'ACTIVE'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              {sprint.status}
            </span>
          </div>

          <div className="mt-3 flex items-center text-gray-500 text-sm gap-1">
            <Clock size={14} />
            <span>
              Created: {new Date(sprint.created).toLocaleDateString()}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
