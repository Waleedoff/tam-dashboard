export type TapsModel = {
  id: number;
  title: string;
  content?: string;
  notification?: boolean;
};

export type StepperProps = {
  title: string;
  description: string;
};
export type UserRegiterType = {
  id: string;
  full_name: string;
  username: string;
  password: string;
  email: string;
  gender: string;
  department: string;
  role: string;
};

export type UserLoginType = {
  username: string;
  password: string;
};

export type TaskCreateType = {
  id: string;
  title: string;
  desription: string;
  priority: string;
};

export type ProjectCreateType = {
  id: string;
  name: string;
  desription: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  status: 'DRAFT' | 'PUBLISHED';
  product_owner_id: string;
  members: string[]; // ✅ تأكد أنها string[] وليست any[] أو never[]
};



export type CreateAnnouncemnt = {
  title: string;
  content: string;
  media_url: string;
  target_roles: string[];
  target_departments: string[];
  publishing_status: string;
};

// src/core/types/room.type.ts
export type RoomType = {
  id: string;
  name: string;
  priority: string;
  status: string;
  created: Date
};

export interface SprintType {
  id: string;
  name: string;
  status: string;
  created: string;
}


export interface SprintTypeForm {
  name: string;
  description: string;
  start_date: string;
  end_date: string;
  status: string
}

// src/core/types/user.type.ts

export interface UserStoryForm {
  title: string;
  description?: string;
  actor: string;
  priority: string;
  status: string;
}

export interface UserStoryType {
  id: string;
  title: string;
  description: string;
  created: string; // ISO Date string
  updated?: string; // Optional if you want to track update time
}
