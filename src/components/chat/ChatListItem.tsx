import React from 'react';
import { User } from '../../types';
import { Avatar } from '../ui/Avatar';
interface ChatListItemProps {
  user: User;
  isActive: boolean;
  onClick: () => void;
}
export function ChatListItem({ user, isActive, onClick }: ChatListItemProps) {
  return (
    <div className={`user-item ${isActive ? 'active' : ''}`} onClick={onClick}>
      <Avatar
        src={user.avatar}
        name={user.username}
        size="md"
        online={user.online} />
      
      <div>
        <p className="user-name">{user.username}</p>
        <p className="user-status">{user.online ? 'Online' : 'Offline'}</p>
      </div>
    </div>);

}