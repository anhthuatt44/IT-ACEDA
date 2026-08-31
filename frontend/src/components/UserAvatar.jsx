import React from 'react';

// The base backend URL for static files
const BACKEND_URL = '';

const UserAvatar = ({ user, size = 40, style = {} }) => {
  if (!user) return null;

  const defaultStyle = {
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: `${size * 0.4}px`,
    objectFit: 'cover',
    ...style
  };

  if (user.avatar_url) {
    // If it's a relative path from the backend
    const imageUrl = user.avatar_url.startsWith('http') 
      ? user.avatar_url 
      : `${BACKEND_URL}${user.avatar_url}`;
      
    return <img src={imageUrl} alt={user.username} style={defaultStyle} />;
  }

  // Fallback to initial
  return (
    <div style={{
      ...defaultStyle,
      backgroundColor: 'var(--bc-blue-tint)',
      color: 'var(--bc-blue)'
    }}>
      {user.username ? user.username.charAt(0).toUpperCase() : '?'}
    </div>
  );
};

export default UserAvatar;
