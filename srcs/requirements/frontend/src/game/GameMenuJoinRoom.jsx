import { useState, useEffect } from "react";
import getAny from "../backend_communication/Get";

function GameMenuJoinRoom({ room }) {

	const [txt, setTxt] = useState("Empty");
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
				setTxt(username1 + " VS " + username2);

				break;

			case 'local':
				setTxt(username1 + " VS IRL Friend"); //idk to change later ig
				
				break;
			
			case 'solo_bot':
				setTxt(username1 + " VS PPPB");

				break;
			
			case 'solo_training':
				setTxt(username1 + " VS a wall.");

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