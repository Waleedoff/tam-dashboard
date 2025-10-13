// src/containers/admin/sprint/ProjectSprintsContainer.tsx
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProjectSprintsList from 'src/components/admin/sprint/ProjectSprintsList';
import CreateSprintForm from 'src/components/admin/sprint/srpint-form';
import { SprintType, SprintTypeForm } from 'src/core/types/user.type';
import { createSprintService, getSprintsByRoomIdService } from 'src/services/http-service';

export default function ProjectSprintsContainer() {
  const { roomId } = useParams();
  const [sprints, setSprints] = useState<SprintType[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const fetchSprints = async () => {
    if (!roomId) return;
    try {
      const data = await getSprintsByRoomIdService(roomId);
      setSprints(data || []);
    } catch (error) {
      // console.error('Error fetching sprints', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSprint = async (data: SprintTypeForm) => {
    if (!roomId) return;
    try {
      await createSprintService(roomId, data);

      fetchSprints();
      setShowModal(false);
    } catch (error) {
      // console.error('Error creating sprint', error);
    }
  };

  useEffect(() => {
    fetchSprints();
  }, [roomId]);

  return (
    <div className="relative">
      <div className="flex items-center justify-between p-6">
        <h1 className="text-2xl font-bold text-tamPurple-tam">Project Sprints</h1>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-tamPurple-tam text-white rounded-lg hover:bg-tamPurple-tam/80"
        >
          Create Sprint
        </button>
      </div>

      <ProjectSprintsList sprints={sprints} loading={loading} />

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="flex-1 bg-black/40"
            onClick={() => setShowModal(false)}
          />
          <div className="w-full max-w-md bg-white shadow-lg p-6 overflow-y-auto">
            <h2 className="text-lg font-bold mb-4">Create New Sprint</h2>
            <CreateSprintForm onSubmit={handleCreateSprint} />
          </div>
        </div>
      )}
    </div>
  );
}
