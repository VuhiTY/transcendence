import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { apiFetch } from '../api'
import '../styles/pages.css'
import '../styles/Profile.css'

const DEFAULT_AVATAR = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='35' r='22' fill='%23aaa'/><ellipse cx='50' cy='85' rx='35' ry='25' fill='%23aaa'/></svg>`

function UserPage() {
	const { username } = useParams()
	const { t } = useTranslation()
	const [user, setUser]       = useState(null)
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		apiFetch(`/dbUser/user/${username}`)
			.then(setUser)
			.catch(() => setUser(null))
			.finally(() => setLoading(false))
	}, [username])

	if (loading) return <div className="page"><p>{t('common.loading')}</p></div>
	if (!user)   return <div className="page"><p>{t('user.not_found')}</p><Link to="/friends">{t('common.back')}</Link></div>

	const winRate = user.gamesPlayed > 0
		? Math.round((user.gamesWon / user.gamesPlayed) * 100)
		: 0

	return (
		<div className="page bg-color">
			<Link to="/" className="profile-back">{t('common.back')}</Link>
			<h1>{user.username}</h1>
			<div className="profile-avatar-wrapper">
				<img
					className="profile-avatar-img"
					src={user.avatarPath ? `/backend${user.avatarPath}` : DEFAULT_AVATAR}
					alt={user.username}
				/>
			</div>
			<div className="profile-stats">
				<table className="profile-table">
					<tbody>
						<tr><td>{t('user.games_played')}</td><td>{user.gamesPlayed}</td></tr>
						<tr><td>{t('user.games_won')}</td><td>{user.gamesWon}</td></tr>
						<tr><td>{t('user.win_rate')}</td><td>{winRate}%</td></tr>
					</tbody>
				</table>
			</div>
		</div>
	)
}

export default UserPage
