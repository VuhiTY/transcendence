import { useState, useEffect } from "react";
import { useTranslation } from 'react-i18next';
import getAny from "../backend_communication/Get";

function GameMenuJoinRoom({ room }) {
	const { t } = useTranslation();

	const [txt, setTxt] = useState(t('common.loading'));
	const [username1, setUsername1] = useState("...");
	const [username2, setUsername2] = useState("...");

	useEffect(() => {
		if (room.players[0]) {
			getAny(`/user/${room.players[0]}`).then(user => {
				setUsername1(user.username);
			});
		}
	}, [JSON.stringify(room.players)]);


	useEffect(() => {
		if (room.players[1]) {
			getAny(`/user/${room.players[1]}`).then(user => {
				setUsername2(user.username);
			});
		}
	}, [JSON.stringify(room.players)]);

	useEffect(() => {

		switch (room.gameMode) {
			case 'online':
				setTxt(t('game.vs_online', { name: username1, opponent: username2 }));

				break;

			case 'local':
				setTxt(t('game.vs_local', { name: username1 }));

				break;

			case 'solo_bot':
				setTxt(t('game.vs_bot', { name: username1 }));

				break;

			case 'solo_training':
				setTxt(t('game.vs_training', { name: username1 }));

				break
		}
	}, [username1, username2]);

	return (
		<>
			{room.status} | {txt} | {room.gameMode}
		</>
		// <th>
		// 	<td>{room.status}</td>
		// 	<td>{txt}</td>
		// 	<td>{room.gameMode}</td>
		// </th>
	);
}

export default GameMenuJoinRoom;