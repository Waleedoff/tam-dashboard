// src/components/admin/userStory/UserStoriesList.tsx
import { useNavigate, useParams } from 'react-router-dom';
import { UserStoryType } from 'src/core/types/user.type';

interface Props {
  stories: UserStoryType[];
  loading: boolean;
}

export default function UserStoriesList({ stories, loading }: Props) {
  const { roomId, sprintId } = useParams();
  const navigate = useNavigate();

  if (loading) {
    return <p className="text-center mt-10 text-gray-500">Loading user stories...</p>;
  }

  if (stories.length === 0) {
    return <p className="text-center mt-10 text-gray-400">No user stories found.</p>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {stories.map((story) => (
        <div
          key={story.id}
          onClick={() =>
            navigate(`/projects/${roomId}/sprints/${sprintId}/user-stories/${story.id}/tasks`)
          }
          className="cursor-pointer rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-lg transition-all duration-200"
        >
          <h4 className="text-lg font-bold text-tamPurple-tam">{story.title}</h4>
          <p className="mt-2 text-sm text-gray-500">{story.description}</p>
        </div>
      ))}
    </div>
  );
}
