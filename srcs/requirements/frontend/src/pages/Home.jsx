import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import '../styles/pages.css'
import LanguageSwitcher from '../i18n/LanguageSwitcher'
import { useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../styles/tmpHome.css'
import GameMenu from '../game/GameMenu'
import YoutubeGif from './VideoTitle'
import ColorShuffle from './ColorShuffle'

// Home page — entry point of the app
function Home()
{
	const { t } = useTranslation();
	const [userInfo, setUserInfo] = useState("profile");

	useEffect(() => {
		ColorShuffle();
	}, []);

	return (
	<div className="page">
		<div className="portal-frame container-fluid">
			{/* corner screws — pure decoration */}
			<span className="screw tl" /><span className="screw tr" />
			<span className="screw bl" /><span className="screw br" />

			{/* marquee ticker, the signature bit */}
			<div className="marquee-bar">
				<div className="marquee-track">
					★ WELCOME TO TRANSCENDENCE ★ NOW LOADING PLAYER DATA... ★ HIGH SCORES UPDATED ★ CHALLENGE A FRIEND ★
				</div>
			</div>

			<div className="row center-column g-0">
				<div className="col-12 col-lg-7 p-3">
					<div className="d-flex align-items-center gap-2 mb-2 flex-wrap">
						<LanguageSwitcher />
						<span className="badge-new">NEW!</span>
					</div>
					<h1 className="portal-title">{t('home.title')}</h1>

					<table className="blockDark tab-table">
						<thead className="blockneutral">
							<tr className="blocklight">
								<th>
									<input type="radio" name="user_info" id="user_info_stats"
									value="stats" checked={userInfo === "stats"}
									onChange={() => setUserInfo("stats")} hidden
									/><label htmlFor="user_info_stats" className="shiny-btn"
									style={{ "--base": "var(--color5)" }}>
										Stats
									</label>
								</th>
								<th>
									<input type="radio" name="user_info" id="user_info_profile"
									value="profile" checked={userInfo === "profile"}
									onChange={() => setUserInfo("profile")} hidden
									/><label htmlFor="user_info_profile" className="shiny-btn"
									style={{ "--base": "var(--color6)" }}>
										Profile
									</label>
								</th>
								<th>
									<input type="radio" name="user_info" id="user_info_friends"
									value="friends" checked={userInfo === "friends"}
									onChange={() => setUserInfo("friends")} hidden
									/><label htmlFor="user_info_friends" className="shiny-btn"
									style={{ "--base": "var(--color7)" }}>
										Friends
									</label>
								</th>
							</tr>
						</thead>
						<tbody className="blockdark">
							<tr>
								<td colSpan={3}>
									<div className="stage-inset">{userInfo}</div>
									<div className="d-flex gap-2 flex-wrap justify-content-center mt-3">
										<Link to="/login" className="btn shiny-btn" style={{ "--base": "var(--color2)" }}>Login</Link>
										<Link to="/register" className="btn shiny-btn" style={{ "--base": "var(--color3)" }}>Register</Link>
									</div>
								</td>
							</tr>
						</tbody>
					</table>
				</div>

				<div className="col-12 col-lg-5 p-3">
					<div className="widget-panel mb-3">
						<div className="widget-header">Now Playing</div>
						<div className="widget-body p-2">
							<img
								className="img-fluid rounded"
								src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/96a9bdf4-ea12-4270-b08e-62d943536d44/d86mdcw-b2a59f69-2072-46b3-80b9-99d376d399f4.gif?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi85NmE5YmRmNC1lYTEyLTQyNzAtYjA4ZS02MmQ5NDM1MzZkNDQvZDg2bWRjdy1iMmE1OWY2OS0yMDcyLTQ2YjMtODBiOS05OWQzNzZkMzk5ZjQuZ2lmIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.SuoEIPSbQWi2rLzh8W08IqBnnCKhvZyHA4IOyOXzi50"
								alt="Featured"
							/>
						</div>
					</div>

					<div className="widget-panel">
						<div className="widget-header">Game Menu</div>
						<div className="widget-body p-2">
							<GameMenu />
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
	);
}

export default Home
