import { Link } from 'react-router-dom'
import { useAuth } from '../AuthContext.jsx';
import { useNavigate } from "react-router-dom";
import { useTranslation } from 'react-i18next'
import '../styles/pages.css'
import LanguageSwitcher from '../i18n/LanguageSwitcher'
import { useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../styles/Home.css'
import Profile from './Profile.jsx'
import Friends from './Friends.jsx'
import Leaderboard from './Leaderboard.jsx'
import GameMenu from '../game/GameMenu'
import ColorShuffle from './ColorShuffle'
import { useRoom } from '../room/useRoom.js';
import Banner from './Banner'


// Home page — entry point of the app
function Home()
{
	const navigate = useNavigate();
	const { user } = useAuth();
	const { t } = useTranslation();
	const [userInfo, setUserInfo] = useState(sessionStorage.getItem('userInfo') || 'profile');
	const [bannerList, setBannerList] = useState([]);
	const [bannerdefault, setBannerDefault] = useState([]);
	// const [userInfo, setUserInfo] = useState("profile");

	useEffect(() => {
		/*if (!socket.connected) socket.connect();
		socket.on('banner', () => {
			setBannerList
		});*/

		const colors = setInterval(() => {
			ColorShuffle();
		}, 1000 * 10);

		return (() => {
			clearInterval(colors);
			//socket.off('banner');
		});
	}, []);

	// useEffect(() => {
	// 	useRoom();
	// }, []);

	function HandleButton() {
		console.log("button pressed");
		if (!user) {
			navigate("/login");
			return ;
		}
	}

	function setSetUserInfo(info) {
		setUserInfo(info);
		sessionStorage.setItem('userInfo', info);
	}
	
	return (
	<div className="page">
		<div className="portal-frame container-fluid">
			<span className="screw tl" /><span className="screw tr" />
			<span className="screw bl" /><span className="screw br" />
			{/*<div className="marquee-bar">
				<div className="marquee-track">
					★ WELCOME TO TRANSCENDENCE ★ NOW LOADING PLAYER DATA... ★ HIGH SCORES UPDATED ★ CHALLENGE A FRIEND ★
				</div>
			</div>*/}
			<Banner />

			<div className="row center-column g-0">
				<div className="col-12 col-lg-12 p-5">
					{/*<div className="d-flex align-items-center gap-2 mb-2 flex-wrap">*/}
					<LanguageSwitcher />
					{/*<div className="widget-panel mb-3">
						<LanguageSwitcher />
					</div>*/}
					<h1 className="portal-title">{t('home.title')}</h1>
					{!user ?
						<div className="play-btn-wrapper">
							<button className="play-btn" onClick={() => HandleButton()} aria-label="Play">
								{/*<span className="badge-new">Play</span>*/}
								<span className="play-btn__ring"></span>
								<svg className="play-btn__icon" viewBox="0 0 24 24" fill="currentColor">
									<path d="M8 5v14l11-7z" />
								</svg>
							</button>
						</div>
						: <div>
					<table className="blockDark tab-table">
						<thead className="blockneutral">
							<tr className="blocklight">
								<th>
									<input type="radio" name="user_info" id="user_info_profile"
									value="profile" checked={userInfo === "profile"}
									onChange={() => setSetUserInfo("profile")} hidden
									/><label htmlFor="user_info_profile" className="shiny-btn"
									style={{ "--base": "var(--color5)" }}>
										Profile
									</label>
								</th>
								<th>
									<input type="radio" name="user_info" id="user_info_play"
									value="play" checked={userInfo === "play"}
									onChange={() => setSetUserInfo("play")} hidden
									/><label htmlFor="user_info_play" className="shiny-btn"
									style={{ "--base": "var(--color6)" }}>
										Play
									</label>
								</th>
								<th>
									<input type="radio" name="user_info" id="user_info_friends"
									value="friends" checked={userInfo === "friends"}
									onChange={() => setSetUserInfo("friends")} hidden
									/><label htmlFor="user_info_friends" className="shiny-btn"
									style={{ "--base": "var(--color7)" }}>
										Friends
									</label>
								</th>
								<th>
									<input type="radio" name="user_info" id="user_info_leaderboard"
									value="leaderboard" checked={userInfo === "leaderboard"}
									onChange={() => setUserInfo("leaderboard")} hidden
									/><label htmlFor="user_info_leaderboard" className="shiny-btn"
									style={{ "--base": "var(--color8)" }}>
										{t('home.leaderboard')}
									</label>
								</th>
							</tr>
						</thead>
						<tbody className="blockdark">
							<tr>
								<td colSpan={4}>
									<div className="stage-inset"> {
											userInfo === "profile" ?
												<Profile />
											: (userInfo === "friends" ?
												<Friends />
											: (userInfo === "leaderboard" ?
												<Leaderboard />
											:
												<GameMenu />))
											}
									</div>
									{/*<div className="d-flex gap-2 flex-wrap justify-content-center mt-3">
										<Link to="/login" className="btn shiny-btn" style={{ "--base": "var(--color2)" }}>Login</Link>
										<Link to="/register" className="btn shiny-btn" style={{ "--base": "var(--color3)" }}>Register</Link>
									</div>*/}
								</td>
							</tr>
						</tbody>
						
					</table>
					</div>}
				</div>

				<div className="col-12 col-lg-12 p-3">
					{/*<div className="widget-panel mb-3">
						<div className="widget-header">Now Playing</div>
						<div className="widget-body p-2">
							<img
								className="img-fluid rounded"
								src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/96a9bdf4-ea12-4270-b08e-62d943536d44/d86mdcw-b2a59f69-2072-46b3-80b9-99d376d399f4.gif?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi85NmE5YmRmNC1lYTEyLTQyNzAtYjA4ZS02MmQ5NDM1MzZkNDQvZDg2bWRjdy1iMmE1OWY2OS0yMDcyLTQ2YjMtODBiOS05OWQzNzZkMzk5ZjQuZ2lmIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.SuoEIPSbQWi2rLzh8W08IqBnnCKhvZyHA4IOyOXzi50"
								alt="Featured"
							/>
						</div>
					</div>*/}

					{/*<div className="widget-panel">
						<div className="widget-header">Game Menu</div>
						<div className="widget-body p-2">
							{showMenu === false ? <div>
							<button className="play-btn" onClick={() => HandleButton()} aria-label="Play">
								<span className="badge-new">Play</span>
								<span className="play-btn__ring"></span>
								<svg className="play-btn__icon" viewBox="0 0 24 24" fill="currentColor">
									<path d="M8 5v14l11-7z" />
								</svg>
							</button></div> :
								<GameMenu />
							}
						</div>
					</div>*/}
				</div>
			</div>
		</div>
	</div>
	);
}

export default Home
