import axios from 'axios';
import { makeRequest } from 'src/core/data-access/http.service';
import { HttpMethods } from 'src/core/enums/httpMethods.enum';
import { urls } from 'src/core/http/urls';
import { CreateAnnouncemnt, ProjectCreateType, RoomType, SprintType, SprintTypeForm, UserLoginType, UserStoryForm } from 'src/core/types/user.type';

export const getData = () => {
  return makeRequest({
    url: '',
    method: HttpMethods.GET,
  });
};

export const postLoginService = async (data: UserLoginType) => {
  return makeRequest({
    url: urls.auth.login,
    method: HttpMethods.POST,
    data,
  }).then((res) => {
    const token = res['access_token'];
    localStorage.setItem('token', token);
  });
};





export const CreateProjecttService = async (data: ProjectCreateType) => {
  return makeRequest({
    url: urls.room.createNewProject,
    method: HttpMethods.POST,
    data,
  });
};


export const getAllMembersService = async (q: string) => {
  return makeRequest({
    url: urls.task.getAllMembers,
    method: HttpMethods.GET,
    params: { q },
  });
};


export const getTasksByUserIdService = async (userId: string) => {
  return makeRequest({
    url: urls.task.getTasksByUserId(userId), // call the function to get full URL
    method: HttpMethods.GET,
  });
};




export const CreateAnnouncementService = async (data: CreateAnnouncemnt) => {
  return makeRequest({
    url: urls.announcement.createAnnouncement,
    method: HttpMethods.POST,
    data,
  });

  
};


export const createSprintService = async (room_id: string, data: SprintTypeForm) => {
  return makeRequest({
    url: urls.sprint.createSprint(room_id),
    method: HttpMethods.POST,
    data,
  });
};




export const getAllRoomsService = async (): Promise<RoomType[]> => {
  return makeRequest({
    url: urls.room.getAllRooms,
    method: HttpMethods.GET,
  });
};



export const getProductOwnerRoomsService = async (): Promise<RoomType[]> => {
  return makeRequest({
    url: urls.room.getProductOwnerRooms,
    method: HttpMethods.GET,
  });
};



export const getSprintsByRoomIdService = async (roomId: string): Promise<SprintType[]> => {
  return makeRequest({
    url: `${urls.sprint.getSprintsByRoomId((roomId))}`,
    method: HttpMethods.GET,
  });
};



export const getUserStoriesService = async (room_id: string, sprint_id: string) => {
  return makeRequest({
    url: urls.userStory.getUserStories(room_id, sprint_id),
    method: HttpMethods.GET,
  });
};

export const createUserStoryService = async (
  room_id: string,
  sprint_id: string,
  data: UserStoryForm
) => {
  return makeRequest({
    url: urls.userStory.createUserStory(room_id, sprint_id),
    method: HttpMethods.POST,
    data,
  });
  
};


export const getAllTasksService = async (userStoryId: string) => {
  return makeRequest({
    url: urls.userStory.getUserStoryTasks(userStoryId),
    method: HttpMethods.GET,
  });
};


// CHANGE IT CAUSE IT JUST LIKE PUBLIC NOW 
// اقتراح مهام من الـ AI
export async function proposeAutoTasksService(roomId: string, userStoryId: string) {
  const res = await axios.post('http://localhost:3002/agent/auto_tasks/propose', null, {
    params: { room_id: roomId, user_story_id: userStoryId },
  });
  
  return res.data?.recommended ?? [];
}

// حفظ المهام المقترحة إلى الـ DB
export async function commitAutoTasksService(recommended: any[]) {
  const res = await axios.post('http://localhost:3002/agent/auto_tasks/commit', { recommended });
  
  return res.data;
}
