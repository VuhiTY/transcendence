import { useState, useEffect, useRef } from "react";
import { socket } from '../backend_communication/socket'
import { useTranslation } from 'react-i18next'

const DEFAULT_MESSAGES = [
  "home.marquee"
];

function Banner() {
	const { t } = useTranslation();
	const [notifications, setNotifications] = useState([]);
	const idRef = useRef(0);
	const timeoutsRef = useRef(new Set());

 	 useEffect(() => {
		if (!socket.connected) socket.connect();

		function handleBanner(data) {
			/*const text = data?.payload?.title;
			if (!text) return ;
			"achievements."*/
			const title = data?.payload?.title;
			if (!title) return;
			console.log("'", title, "'");
			const text = `achievements.${title}.name`;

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
					<span key={i}>{hasNotifications ? (`${t('profile.achievement_unlocked')}: ${t(msg)}`) : t(msg)} ★ </span>
				))}
			</div>
		</div>
	);
}

export default Banner;