import { User, Message } from '../types';

// A few demo users to chat with
export const mockUsers: User[] = [
{
  id: 'u1',
  username: 'Alex Rivera',
  email: 'alex@example.com',
  avatar: 'https://i.pravatar.cc/150?u=u1',
  online: true
},
{
  id: 'u2',
  username: 'Sam Chen',
  email: 'sam@example.com',
  avatar: 'https://i.pravatar.cc/150?u=u2',
  online: false
},
{
  id: 'u3',
  username: 'Jordan Lee',
  email: 'jordan@example.com',
  avatar: 'https://i.pravatar.cc/150?u=u3',
  online: true
},
{
  id: 'u4',
  username: 'Casey Smith',
  email: 'casey@example.com',
  avatar: 'https://i.pravatar.cc/150?u=u4',
  online: true
}];


// Some starter messages so chats aren't empty
export const initialMessages: Message[] = [
{
  id: 'm1',
  fromUserId: 'u1',
  toUserId: 'me',
  text: 'Hey! Welcome to the chat app 👋',
  time: new Date(Date.now() - 1000 * 60 * 30).toISOString()
},
{
  id: 'm2',
  fromUserId: 'u1',
  toUserId: 'me',
  text: 'How are you doing today?',
  time: new Date(Date.now() - 1000 * 60 * 28).toISOString()
},
{
  id: 'm3',
  fromUserId: 'u3',
  toUserId: 'me',
  text: 'Hi there! Let me know if you want to chat.',
  time: new Date(Date.now() - 1000 * 60 * 10).toISOString()
}];