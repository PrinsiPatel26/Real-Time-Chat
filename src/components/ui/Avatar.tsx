import React from 'react';
interface AvatarProps {
  src?: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
  online?: boolean;
}
export function Avatar({ src, name, size = 'md', online }: AvatarProps) {
  const initials = name.
  split(' ').
  map((n) => n[0]).
  join('').
  substring(0, 2).
  toUpperCase();
  return (
    <div className={`avatar avatar-${size}`}>
      {src ? <img src={src} alt={name} /> : <span>{initials}</span>}
      {online && <span className="online-dot" />}
    </div>);

}