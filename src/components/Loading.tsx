import React from 'react';
import { Spinner } from '@chakra-ui/react';

interface LoadingProps {
  message?: string;
}

const Loading: React.FC<LoadingProps> = ({ message = 'Loading...' }) => {
  return (
    <div className="flex items-center justify-center h-full">
      <Spinner size="xl" aria-label="Loading spinner" />
      <span className="ml-2 text-gray-600">{message}</span>
    </div>
  );
};

export default Loading;