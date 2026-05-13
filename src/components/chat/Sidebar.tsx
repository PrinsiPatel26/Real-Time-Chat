import React from 'react';
import { LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { mockUsers } from '../../data/mockData';
import { Avatar } from '../ui/Avatar';
import { ChatListItem } from './ChatListItem';
interface SidebarProps {
  selectedUserId: string | null;
  onSelectUser: (userId: string) => void;
  hiddenOnMobile: boolean;
}
export function Sidebar({
  selectedUserId,
  onSelectUser,
  hiddenOnMobile
}: SidebarProps) {
  const { user, logout } = useAuth();
  return (
    <div className={`sidebar ${hiddenOnMobile ? 'hidden-mobile' : ''}`}>
      <div className="sidebar-header">
        <div className="d-flex align-items-center gap-2">
          <Avatar
            src={user?.avatar}
            name={user?.username || 'You'}
            size="md"
            online />
          
          <div>
            <p
              className="mb-0 fw-semibold"
              style={{
                fontSize: '0.95rem'
              }}>
              
              {user?.username}
            </p>
            <p
              className="mb-0 text-muted"
              style={{
                fontSize: '0.75rem'
              }}>
              
              {user?.email}
            </p>
          </div>
        </div>
        <button className="icon-btn" onClick={logout} title="Logout">
          <LogOut size={18} />
        </button>
      </div>

      <div className="flex-grow-1 overflow-auto">
        <p
          className="px-3 pt-3 pb-1 mb-0 text-muted fw-semibold"
          style={{
            fontSize: '0.75rem',
            letterSpacing: '0.05em'
          }}>
          
          CONTACTS
        </p>
        {mockUsers.map((u) =>
        <ChatListItem
          key={u.id}
          user={u}
          isActive={selectedUserId === u.id}
          onClick={() => onSelectUser(u.id)} />

        )}
      </div>
    </div>);

}