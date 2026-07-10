import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { socket } from '../backend_communication/socket'
import { useAuth } from '../AuthContext.jsx'
import '../styles/GamePage.css'

const MAX_HISTORY = 1000;
const BOTTOM_THRESHOLD = 4;

function GameChat({ roomId }) {
	const { t } = useTranslation();
	const { user } = useAuth();
	const [messages, setMessages] = useState([]);
	const [input, setInput] = useState('');
	const containerRef = useRef(null);
	const wasAtBottomRef = useRef(true);

	useEffect(() => {
		if (!socket.connected) socket.connect();
		const handler = (msg) => {
			if (msg.roomId !== roomId) return;
			const el = containerRef.current;
			if (el) {
				wasAtBottomRef.current = el.scrollHeight - el.scrollTop - el.clientHeight <= BOTTOM_THRESHOLD;
			}
			setMessages(prev => [...prev, msg].slice(-MAX_HISTORY));
		};
		socket.on('chatMessage', handler);
		return () => { socket.off('chatMessage', handler); };
	}, [roomId]);

	useEffect(() => {
		const el = containerRef.current;
		if (el && wasAtBottomRef.current) {
			el.scrollTop = el.scrollHeight;
		}
	}, [messages]);

	const handleSend = () => {
		const message = input.trim();
		if (!message || !user?.id) return;
		socket.emit('chatMessage', { userId: user.id, message });
		setInput('');
	};

	const handleKey = (e) => {
		if (e.key === 'Enter') handleSend();
	};

	return (
		<div className="game-chat">
			<div className="chat-messages" ref={containerRef}>
				{messages.map((msg, i) => (
					<p key={`${msg.timestamp}-${i}`}><strong>{msg.username}</strong>: {msg.message}</p>
				))}
			</div>
			<div className="chat-input">
				<input
					type="text"
					value={input}
					onChange={(e) => setInput(e.target.value)}
					onKeyDown={handleKey}
					placeholder={t('chat.placeholder')}
					maxLength={200}
				/>
				<button onClick={handleSend} disabled={!input.trim()}>{t('chat.send')}</button>
			</div>
		</div>
	);
}

export default GameChat;
