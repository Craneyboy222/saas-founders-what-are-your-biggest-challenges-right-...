import { useState, useEffect, useRef } from 'react';

export function useWebSocket(url: string) {
  const [message, setMessage] = useState<string | null>(null);
  const [status, setStatus] = useState<'connecting' | 'open' | 'closed'>('connecting');
  const socket = useRef<WebSocket | null>(null);

  useEffect(() => {
    socket.current = new WebSocket(url);

    socket.current.onopen = () => setStatus('open');
    socket.current.onclose = () => setStatus('closed');
    socket.current.onmessage = (event) => setMessage(event.data);

    return () => {
      socket.current?.close();
    };
  }, [url]);

  const sendMessage = (msg: string) => {
    if (socket.current && status === 'open') {
      socket.current.send(msg);
    }
  };

  return { message, status, sendMessage };
}