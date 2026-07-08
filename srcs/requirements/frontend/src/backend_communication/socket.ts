import { io, Socket } from 'socket.io-client';
import { useEffect } from 'react';

export const socket: Socket = io("/", {
  path: "/backend/socket.io",
  autoConnect: false,
});

export function initSocket() {
  useEffect(() => {
    socket.connect();

	if (!socket.connected) socket.connect();
	socket.on('connect', () => {
		console.log('Trying to connect...', socket.id);
		//socket.emit("subscribeToPresence");
	});

    return () => {
      socket.off();
    };
  }, []);
}