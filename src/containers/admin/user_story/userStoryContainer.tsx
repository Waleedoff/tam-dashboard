// src/containers/admin/userStory/UserStoriesContainer.tsx
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import CreateUserStoryForm from 'src/components/admin/userStory/user-story-form';
import UserStoriesList from 'src/components/admin/userStory/UserStoryLIst';
import { UserStoryForm,UserStoryType } from 'src/core/types/user.type';
import { createUserStoryService,getUserStoriesService } from 'src/services/http-service';

export default function UserStoriesContainer() {
  const { roomId, sprintId } = useParams();
  const [stories, setStories] = useState<UserStoryType[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const fetchStories = async () => {
    if (!roomId || !sprintId) return;
    try {
      const data = await getUserStoriesService(roomId, sprintId);
      setStories(data || []);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateStory = async (data: UserStoryForm) => {
    if (!roomId || !sprintId) return;
    await createUserStoryService(roomId, sprintId, data);
    fetchStories();
    setShowModal(false);
  };

  useEffect(() => {
    fetchStories();
  }, [roomId, sprintId]);

  return (
    <div className="relative">
      <div className="flex items-center justify-between p-6">
        <h1 className="text-2xl font-bold text-tamPurple-tam">User Stories</h1>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-tamPurple-tam text-white rounded-lg hover:bg-tamPurple-tam/80"
        >
          Create User Story
        </button>
      </div>

      <UserStoriesList stories={stories} loading={loading} />

      {showModal && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/40" onClick={() => setShowModal(false)} />
          <div className="w-full max-w-md bg-white shadow-lg p-6 overflow-y-auto">
            <h2 className="text-lg font-bold mb-4">Create New User Story</h2>
            <CreateUserStoryForm onSubmit={handleCreateStory} />
          </div>
        </div>
      )}
    </div>
  );
}
