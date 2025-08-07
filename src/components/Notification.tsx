import React from 'react';

interface NotificationProps {
  title: string;
  message: string;
  onDismiss: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, message, onDismiss }) => (
  <div className="bg-white shadow-md rounded-md p-4 max-w-sm mx-auto">
    <div className="flex justify-between items-center">
      <h3 className="text-lg font-semibold">{title}</h3>
      <button
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="text-gray-500 hover:text-gray-700"
      >
        &times;
      </button>
    </div>
    <p className="text-sm text-gray-600 mt-2">{message}</p>
  </div>
);

export default Notification;
