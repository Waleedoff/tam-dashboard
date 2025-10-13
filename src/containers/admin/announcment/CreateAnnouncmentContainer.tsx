// src/containers/admin/announcement/CreateAnnouncementContainer.tsx
import { toast } from 'react-toastify';
import CreateAnnouncementForm from 'src/components/admin/announcment/announcment-form';
// import { appRoutesObj } from 'src/app.paths';
import { CreateAnnouncemnt } from 'src/core/types/user.type';
import { CreateAnnouncementService } from 'src/services/http-service';

export default function CreateAnnouncementContainer() {
//   const navigate = useNavigate();

  const handleCreateAnnouncement = async (values: CreateAnnouncemnt) => {
    try {
      await CreateAnnouncementService(values);
      toast.success('Announcement created successfully');
    //   navigate(appRoutesObj.getAnnouncementPath());
    } catch (error: any) {
      toast.error(error?.message || 'Failed to create announcement');
    }
  };

  return <CreateAnnouncementForm onSubmit={handleCreateAnnouncement} />;
}
