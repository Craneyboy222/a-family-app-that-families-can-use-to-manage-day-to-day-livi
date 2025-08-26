import React from 'react';

interface NotificationProps {
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

const Notification: React.FC<NotificationProps> = ({ title, message, type }) => {
  let bgColor;

  switch (type) {
    case 'success':
      bgColor = 'bg-green-100';
      break;
    case 'error':
      bgColor = 'bg-red-100';
      break;
    case 'warning':
      bgColor = 'bg-yellow-100';
      break;
    default:
      bgColor = 'bg-blue-100';
  }

  return (
    <div className={`${bgColor} p-4 rounded-lg shadow-lg`} role="alert">
      <strong>{title}</strong>
      <p>{message}</p>
    </div>
  );
};

export default Notification;