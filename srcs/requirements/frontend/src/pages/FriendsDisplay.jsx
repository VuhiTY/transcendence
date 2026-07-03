import { useEffect, useState } from 'react'
import { socket } from '../backend_communication/socket'

function FriendsDisplay() {
	const [friends, setFriends] = useState(new Map());

	const onStatus = (data) => {
		console.log(`${data.userId}: ${data.status}`);
		setFriends(prev => {
			const next = new Map(prev);
			next.set(data.userId, data.status);
			return next;
		});
	};

	useEffect(() => {
		if (!socket.connected) socket.connect();
		socket.on("status", onStatus);
	}, []);

	return (
		<div>
			{Array.from(friends).map(([userId, status]) => (
				<div key={userId}>
					<p>{userId} - {status}</p>
				</div>))}
		</div>
	);
}

export default FriendsDisplay