import { useState, useEffect } from 'react'
import { socket } from '../backend_communication/socket'

export function useFriends() {
	const [listStatus, setListStatus] = useState(new Map());

	const onStatus = (data) => {
		console.log(`from useFriends ${data.username}: ${data.status}`);
		setListStatus(prev => {
			const next = new Map(prev);
			next.set(data.username, data.status);
			return next;
		});
	};

	useEffect(() => {
		if (!socket.connected) socket.connect();
		socket.on("status", onStatus);
		//socket.emit("friendStatus");
	}, []);

	return { listStatus };
}