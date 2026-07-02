import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import '../styles/tmpHome.css'
import GamePage from './GamePage'
import YoutubeGif from './VideoTitle'
import ColorShuffle from './ColorShuffle'

// Home page — entry point of the app
function Home()
{
	const [userInfo, setUserInfo] = useState("profile");
	//friendlist
	//stats
	//chat
	//profile
	/*
	<div className="page">
			<h1>Transcendence</h1>
			<br />
			<Link to="/game" className="btn">Play</Link>
			<Link to="/login" className="btn">Login</Link>
			<Link to="/register" className="btn">Register</Link>
			<Link to="/profile" className="btn">Profile</Link>
			<Link to="/tournament" className="btn">Tournament</Link>
			<Link to="/friends" className="btn">Friends</Link>
			<Link to="/settings" className="btn">Settings</Link>
			<Link to="/fetcher" className="btn">Fetching</Link>
		</div>
		*/
	useEffect(() => {
		ColorShuffle();
	}, []);

	return (
	<div className="page">
		<div className="center-column">
			<div>
				<table className="blockDark">
				<thead className="blockneutral">
					<tr className="blocklight"><th>
						<input type="radio" name="user_info" id="user_info_stats"
						value="stats" checked={userInfo === "stats"}
						onChange={() => setUserInfo("stats")} hidden
						/><label for="user_info_stats" className="shiny-btn"
						style={{ "--base": "var(--color5)" }}>
							Stats
						</label>
					</th><th>
						<input type="radio" name="user_info" id="user_info_profile"
						value="profile" checked={userInfo === "profile"}
						onChange={() => setUserInfo("profile")} hidden
						/><label for="user_info_profile" className="shiny-btn"
						style={{ "--base": "var(--color6)" }}>
							Profile
						</label>
					</th><th>
						<input type="radio" name="user_info" id="user_info_friends"
						value="friends" checked={userInfo === "friends"}
						onChange={() => setUserInfo("friends")} hidden
						/><label for="user_info_friends" className="shiny-btn"
						style={{ "--base": "var(--color7)" }}>
							Friends
						</label>
					</th></tr>
				</thead>
				<tbody className="blockdark">
					{userInfo}
					<Link to="/login" className="btn">Login</Link>
					<Link to="/register" className="btn">Register</Link>
				</tbody>
				</table>
			</div>
			<div>
				<div className="blockdark">
					<img src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/96a9bdf4-ea12-4270-b08e-62d943536d44/d86mdcw-b2a59f69-2072-46b3-80b9-99d376d399f4.gif?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi85NmE5YmRmNC1lYTEyLTQyNzAtYjA4ZS02MmQ5NDM1MzZkNDQvZDg2bWRjdy1iMmE1OWY2OS0yMDcyLTQ2YjMtODBiOS05OWQzNzZkMzk5ZjQuZ2lmIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.SuoEIPSbQWi2rLzh8W08IqBnnCKhvZyHA4IOyOXzi50"/>
				</div>
				<div className="blockdark">
					{GamePage()}
				</div>
			</div>
		</div>
	</div>
	);
}

export default Home
