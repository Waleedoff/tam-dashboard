const TamURL = process.env['REACT_APP_TAM_BACKEND_SERVICE_LINK'];

type URLs = {
  auth: {
    userRegister: string;
    login: string;
  };
  task: {
    getAllTasks: string;
    getWorkspaceTasks: string;
    createTask: string;
    updateTask: string;
    updateStatusTask: (task_id: string) => string;
    getStatistics: string;
    getAllMembers: string;
    getTasksByUserId: (user_id: string) => string;
    langChain: string;
  };
  announcement: {
    createAnnouncement: string;
    getAllAnnouncement: string;
  };

  room: {
    createNewProject: string;
    getAllRooms: string;
    getProductOwnerRooms: string

    getChatTasks: (room_id: string) => string;
  };

  sprint: {
    createSprint: (room_id: string) => string;
    getSprintsByRoomId: (room_id: string) => string;
  };

  userStory: {

    getUserStories: (room_id: string, sprint_id: string) =>
      string;

    getUserStoryTasks: (userStoryId: string) =>
      string;
    
    createUserStory: (room_id: string, sprint_id: string) =>
      string
  };

  department: {
    getDepartments: string;
  };
};

export const urls: URLs = {
  auth: {
    userRegister: `${TamURL}/auth/register`,
    login: `${TamURL}/auth/admin/login`,
  },
  task: {
    getAllTasks: `${TamURL}/task`,
    getWorkspaceTasks: `${TamURL}/task/workspace`,
    createTask: `${TamURL}/task`,
    updateTask: `${TamURL}/task`,
    updateStatusTask: (task_id: string) => `${TamURL}/task/${task_id}/status`,
    getStatistics: `${TamURL}/task/statistics`,
    getAllMembers: `${TamURL}/auth/members`,
    getTasksByUserId: (user_id: string) => `${TamURL}/task/${user_id}/tasks`,
    langChain:  `${TamURL}/task/langchain-query`,

  },
  announcement: {
    createAnnouncement: `${TamURL}/announcement`,
    getAllAnnouncement: `${TamURL}/announcement`,
  },
  department: {
    getDepartments: `${TamURL}/organization/departments`,
  },
  room: {
    createNewProject: `${TamURL}/room`,
    getAllRooms: `${TamURL}/room/me`,
    getProductOwnerRooms: `${TamURL}/room/me/product-owner`,
    getChatTasks: (room_id: string) => `${TamURL}/chat/${room_id}`
  },
sprint: {
  createSprint: (room_id: string) => `${TamURL}/sprint/${room_id}`,
  getSprintsByRoomId: (room_id: string) => `${TamURL}/sprint/${room_id}`,
},

userStory: {
  getUserStories: (room_id: string, sprint_id: string) =>
    `${TamURL}/user_story/${room_id}/${sprint_id}`,
  createUserStory: (room_id: string, sprint_id: string) =>
    `${TamURL}/user_story/${room_id}/${sprint_id}`,
  getUserStoryTasks: (userStoryId: string) => 
    `${TamURL}/task/${userStoryId}`,
  },
};


