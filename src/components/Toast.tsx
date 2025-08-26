import React, { useEffect } from 'react';

interface ToastProps {
  message: string;
  duration?: number;
  onDismiss: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, duration = 3000, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer);
  }, [duration, onDismiss]);

  return (
    <div className="fixed bottom-0 right-0 mb-4 mr-4 p-4 bg-gray-800 text-white rounded-lg shadow-lg">
      {message}
    </div>
  );
};

export default Toast;