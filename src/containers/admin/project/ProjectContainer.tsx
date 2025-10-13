// src/containers/admin/project/ProjectsContainer.tsx
import { useEffect, useState } from 'react';
import ProjectsList from 'src/components/admin/project/ProductOwnerProjectsList';
import CreateRoomForm from 'src/components/admin/project/project-form';
import { ProjectCreateType,RoomType } from 'src/core/types/user.type';
import { getProductOwnerRoomsService } from 'src/services/http-service';
import { CreateProjecttService } from 'src/services/http-service';

export default function ProjectsContainer() {
  const [projects, setProjects] = useState<RoomType[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const fetchProjects = async () => {
    try {
      const data = await getProductOwnerRoomsService();
      setProjects(data || []);
    } catch (error) {
      // console.error('Error fetching projects', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (data: ProjectCreateType) => {
    try {
      await CreateProjecttService(data);
      fetchProjects(); // إعادة تحديث القائمة بعد الإنشاء
      setShowModal(false);
    } catch (error) {
      // console.error('Error creating project', error);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="relative">
      <ProjectsList
        projects={projects}
        loading={loading}
        onCreateClick={() => setShowModal(true)}
      />

      {/* Modal لإنشاء مشروع */}
      {showModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
    <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-6 relative">
      <button
        onClick={() => setShowModal(false)}
        className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
      >
        ×
      </button>
      <h2 className="text-lg font-bold mb-4">Create New Project</h2>
      <CreateRoomForm onSubmit={handleCreateProject} />
    </div>
  </div>
)}

    </div>
  );
}
