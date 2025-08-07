import { useState, useCallback } from 'react';

interface NotificationOptions {
  title: string;
  body?: string;
  icon?: string;
}

export function useNotification() {
  const [permission, setPermission] = useState<NotificationPermission>(Notification.permission);

  const requestPermission = useCallback(() => {
    if (permission === 'default') {
      Notification.requestPermission().then(setPermission);
    }
  }, [permission]);

  const notify = useCallback(({ title, body, icon }: NotificationOptions) => {
    if (permission === 'granted') {
      new Notification(title, { body, icon });
    }
  }, [permission]);

  return { requestPermission, notify };
}