import '../styles/GamePage.css'
import { useRef, useState, useEffect } from 'react'
import freddyGif from '../assets/blue-freddy-3601182423.gif'
import freddyGoat from '../assets/freddy.png'
import GameHeaderSoloTraining from "./GameHeader_GameModes/GameHeaderSoloTraining"
import GameHeaderSoloBot from "./GameHeader_GameModes/GameHeaderSoloBot"
import GameHeaderLocal from "./GameHeader_GameModes/GameHeaderLocal"
import { useRoom } from '../room/useRoom'
import getAny from '../backend_communication/Get'

function GameHeader({ score, gameMode, players }) {
	const p1 = useRef({ name: "SALAMI" }); // to update later so its the actual players names/scores
	const p2 = useRef({ name: "AAAAA" }); // to update later so its the actual players names/scores
	const [username1, setUsername1] = useState("...");
	const [username2, setUsername2] = useState("...");
	const [avatar1, setAvatar1] = useState(null);
	const [avatar2, setAvatar2] = useState(null);

	useEffect(() => {
		if (players[0]) {
			getAny(`/user/${players[0]}`).then(user => {
				if (!user) return ;
				setUsername1(user.username);
				setAvatar1(user.avatar);
			});
		}
	}, [JSON.stringify(players)]);


	useEffect(() => {
		if (players[1]) {
			getAny(`/user/${players[1]}`).then(user => {
				if (!user) return ;
				setUsername2(user.username);
				setAvatar2(user.avatar);
			});		}
	}, [JSON.stringify(players)]);

	return (
		<div className="game-header">
			<div className="game-header-p1">
				<div className="avatar avatar-p1">
					<img src={avatar1 ? `/backend${avatar1}` : freddyGif} alt="player 1 " />
				</div>
				{/* <span className='p-name p1-name'>{p1.current.name}</span> */}
				<span className='p-name p1-name'>{username1}</span>
			</div>
			<div className="game-header-score">
				{/* <span>{p1.current.score}</span>
				<span>:</span>
				<span>{p2.current.score}</span> */}
				<div className="score-row">
					<span className='score-text'>{score.leftPlayer}</span>
					<span className='score-text'>:</span>
					<span className='score-text'>{score.rightPlayer}</span>
				</div>
				<span className='vs-text'>VS</span>
			</div>
			{gameMode == "solo_training" ? (
				<GameHeaderSoloTraining />
			) : (
				<div>
				{gameMode == "solo_bot" ? (
					<GameHeaderSoloBot />
				) : (
					<div>
						{gameMode == "local" ? (
							<GameHeaderLocal />
						) : (
							<div className="game-header-p2">
								{/* <span className='p-name p2-name'>{p2.current.name}</span> */}
								<span className='p-name p2-name'>{username2}</span>
								<div className="avatar avatar-p2">
									<img src={avatar2 ? `/backend${avatar2}` : freddyGoat} alt="player 2 " />
								</div>
							</div>
						)}
					</div>
				)}
				</div>
			)}
		</div>
	)
}

export default GameHeader;