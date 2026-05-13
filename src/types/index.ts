export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  online: boolean;
}

export interface Message {
  id: string;
  fromUserId: string;
  toUserId: string;
  text: string;
  time: string; // ISO string
}