import { useState, useEffect, useRef } from "react";
import { socket } from '../backend_communication/socket'

const DEFAULT_MESSAGES = [
  "WELCOME TO TRANSCENDENCE",
  "CHALLENGE A FRIEND",
  "PONG SUPREMACY"
];

function Banner() {
  const [notifications, setNotifications] = useState([]);
  const idRef = useRef(0);
  const timeoutsRef = useRef(new Set());

 	 useEffect(() => {
		if (!socket.connected) socket.connect();

		function handleBanner(data) {
			console.log("Received for banner", data);
			const text = data?.payload?.message;
			if (!text) return console.log(`I'm dum`, text);

			const id = idRef.current++;
			setNotifications((prev) => [...prev, { id, text }]);

			const timeoutId = setTimeout(() => {
				setNotifications((prev) => prev.filter((n) => n.id !== id));
				timeoutsRef.current.delete(timeoutId);
			}, 1000 * 60 * 5);

			timeoutsRef.current.add(timeoutId);
		}
		socket.on("banner", handleBanner);

		return () => {
			socket.off("banner", handleBanner);
			timeoutsRef.current.forEach(clearTimeout);
			timeoutsRef.current.clear();
		};
	}, []);

	const hasNotifications = notifications.length > 0;
	const messages = hasNotifications
		? notifications.map((n) => n.text)
		: DEFAULT_MESSAGES;

	const trackKey = hasNotifications
    ? `notif-${notifications.map((n) => n.id).join("-")}`
    : "default";

	return (
		<div className="marquee-bar">
			<div className="marquee-track">
				<span>★ </span>
				{messages && messages.map((msg, i) => (
					<span key={i}>{msg} ★ </span>
				))}
			</div>
		</div>
	);
}

export default Banner;