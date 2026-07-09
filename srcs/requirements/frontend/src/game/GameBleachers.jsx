import { useState, useEffect } from 'react'
import freddyGif from '../assets/blue-freddy-3601182423.gif'
import freddyGoat from '../assets/freddy.png'
import getAny from '../backend_communication/Get'
import '../styles/GamePage.css'

function GameBleachers({ spectators = [] }) {
	const safeSpectators = Array.isArray(spectators) ? spectators : [];
	const spectamount = safeSpectators.length;
	const MAX_VISIBLE = 6;
	const [usernames, setUsernames] = useState({});
	const [avatars, setAvatars] = useState({});

	// title={usernames[id] ?? '...'}

	useEffect(() => {
        safeSpectators.forEach(id => {
            if (id && !(id in usernames)) {
                getAny(`/user/${id}`).then(user => {
                    setUsernames(prev => ({ ...prev, [id]: user.username }));
					setAvatars(prev => ({ ...prev, [id]: user.avatar}));
                });
            }
        });
    }, [safeSpectators]);

	return (
		<div className="game-bleachers">
			{safeSpectators.slice(0, MAX_VISIBLE).map((id, i) => (
				<div key={id} className="seat" title={usernames[id] ?? '...'}>
					{i % 2 == 0 ? (
						<img src={avatars[id] ? `/backend${avatars[id]}` : freddyGif} alt={usernames[id] ?? 'spectator'} />
						// <img src={freddyGif} alt={usernames[id] ?? 'spectator'} />
					) : (
						<img src={avatars[id] ? `/backend${avatars[id]}` : freddyGoat} alt={usernames[id] ?? 'spectator'} />
						// <img src={freddyGoat} alt={usernames[id] ?? 'spectator'} />
					)}
				</div>
			))}
			{spectamount > MAX_VISIBLE && (
				<div className="seat seat-more">+{spectamount - MAX_VISIBLE}</div>
			)}
		</div>
	)
}

export default GameBleachers;