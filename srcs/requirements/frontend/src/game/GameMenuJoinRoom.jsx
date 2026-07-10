import { useTranslation } from 'react-i18next'
import { useState, useEffect } from "react";
import getAny from "../backend_communication/Get";

function GameMenuJoinRoom({ room }) {
	const { t } = useTranslation();
	const [txt, setTxt] = useState("Empty");
	const [username1, setUsername1] = useState("...");
	const [username2, setUsername2] = useState("...");
	const [gameMode, setGameMode] = useState("");

	useEffect(() => {
		if (room.players[0]) {
			getAny(`/user/${room.players[0]}`).then(user => {
				setUsername1(user.username);
			});
		} else {
			setUsername1("...");
		}
	}, [JSON.stringify(room.players), room.players[0	]]);


	useEffect(() => {
		if (room.players[1]) {
			getAny(`/user/${room.players[1]}`).then(user => {
				setUsername2(user.username);
			});
		} else {
			setUsername2("...");
		}
	}, [JSON.stringify(room.players), room.players[1]]);

	useEffect(() => {

		switch (room.gameMode) {
			case 'online':
				setTxt(username1 + " VS " + username2);
				setGameMode(t('game.mode_online'));

				break;

			case 'local':
				setTxt(username1 + " VS IRL Friend"); //idk to change later ig
				setGameMode(t('game.mode_local'));
				
				break;
			
			case 'solo_bot':
				setTxt(username1 + " VS PPPB");
				setGameMode(t('game.mode_pppb'));

				break;

			case 'solo_bot':
				setTxt(t('game.vs_bot', { name: username1 }));

				break;

			case 'solo_training':
				setTxt(username1 + " VS " + t('game.a_wall'));
				setGameMode(t('game.mode_training'));

				break
		}

	}, [username1, username2]);

	return (
		<>
			{room.status} | {txt} | {gameMode}
		</>
	);
}

export default GameMenuJoinRoom;