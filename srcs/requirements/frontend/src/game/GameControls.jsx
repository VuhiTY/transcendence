import { useRef, useEffect, useState } from 'react'
import { FRAMERATE } from './game_config';
import { socket } from '../backend_communication/socket'
import { useAuth } from '../AuthContext.jsx';
import { easter_egg } from './game_easteregg.js';

function GameControls() {

	const keysBE = useRef({ w: false, s: false, up: false, down: false });
	const { user } = useAuth();
	if (!socket.connected) socket.connect();	

	/*useEffect(() => {
		const handleKeyDown = (e) => {
			if (e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === " ") {
				e.preventDefault();
			}
			if (e.key === "w" || e.key === "W") keysBE.current.w = true;
			if (e.key === "s" || e.key === "S") keysBE.current.s = true;
			if (e.key === "ArrowUp") keysBE.current.up = true;
			if (e.key === "ArrowDown") keysBE.current.down = true;
			if (e.key === " " && e.shiftKey) {socket.emit('SFX', { sound: 'SFX_LongClap' });}
			else if (e.key === " ") socket.emit('SFX', { sound: 'SFX_Clap' });
			easter_egg(e);
		};
		const handleKeyUp = (e) => {
			if (e.key === "w" || e.key === "W") keysBE.current.w = false;
			if (e.key === "s" || e.key === "S") keysBE.current.s = false;
			if (e.key === "ArrowUp") keysBE.current.up = false;
			if (e.key === "ArrowDown") keysBE.current.down = false;
		};
		window.addEventListener("keydown", handleKeyDown);
		window.addEventListener("keyup", handleKeyUp);
		return () => {
			window.removeEventListener("keydown", handleKeyDown);
			window.removeEventListener("keyup", handleKeyUp);
		}
	}, []);*/

	useEffect(() => {
		const isTypingTarget = (target) => {
			if (!target) return false;
			const tag = target.tagName;
			return (
				tag === "INPUT" ||
				tag === "TEXTAREA" ||
				target.isContentEditable
			);
		};

		const handleKeyDown = (e) => {
			if (isTypingTarget(e.target)) return; // let the chat handle it normally

			if (e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === " ") {
				e.preventDefault();
			}
			if (e.key === "w" || e.key === "W") keysBE.current.w = true;
			if (e.key === "s" || e.key === "S") keysBE.current.s = true;
			if (e.key === "ArrowUp") keysBE.current.up = true;
			if (e.key === "ArrowDown") keysBE.current.down = true;
			if (e.key === " " && e.shiftKey) {
				socket.emit('SFX', { sound: 'SFX_LongClap' });
			} else if (e.key === " ") {
				socket.emit('SFX', { sound: 'SFX_Clap' });
			}
			easter_egg(e);
		};

		const handleKeyUp = (e) => {
			if (isTypingTarget(e.target)) return;

			if (e.key === "w" || e.key === "W") keysBE.current.w = false;
			if (e.key === "s" || e.key === "S") keysBE.current.s = false;
			if (e.key === "ArrowUp") keysBE.current.up = false;
			if (e.key === "ArrowDown") keysBE.current.down = false;
		};

		window.addEventListener("keydown", handleKeyDown);
		window.addEventListener("keyup", handleKeyUp);
		return () => {
			window.removeEventListener("keydown", handleKeyDown);
			window.removeEventListener("keyup", handleKeyUp);
		};
	}, []);

	useEffect(() => {
		const inputInterval = setInterval(() => {
			socket.emit('inputs', {
				id: user?.id,
				keys: keysBE.current });
		}, 1000 / FRAMERATE);

		return () => {
			clearInterval(inputInterval);
		};
	}, []);

} 

export default GameControls;