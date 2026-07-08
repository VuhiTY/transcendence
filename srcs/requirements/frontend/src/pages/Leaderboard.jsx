import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { apiFetch } from '../api'
import { useAuth } from '../AuthContext'
import '../styles/pages.css'
import '../styles/Leaderboard.css'

const DEFAULT_AVATAR = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='35' r='22' fill='%23aaa'/><ellipse cx='50' cy='85' rx='35' ry='25' fill='%23aaa'/></svg>`

function Leaderboard() {
	const { t } = useTranslation()
	const navigate = useNavigate()
	const { user } = useAuth()

	const [rows,    setRows]    = useState([])
	const [loading, setLoading] = useState(true)
	const [error,   setError]   = useState(null)

	useEffect(() => {
		apiFetch('/dbUser/leaderboard')
			.then(data => setRows(data ?? []))
			.catch(e => setError(e.message))
			.finally(() => setLoading(false))
	}, [])

	if (loading) return <div className="page"><p>{t('common.loading')}</p></div>
	if (error)   return <div className="page"><p className="profile-error">{error}</p><Link to="/">{t('common.back')}</Link></div>

	return (
		<div className="page">
			<Link to="/" className="profile-back">{t('common.back')}</Link>
			<h1>{t('leaderboard.title')}</h1>

			{rows.length === 0
				? <p className="friends-empty">{t('leaderboard.empty')}</p>
				: (
					<table className="leaderboard-table">
						<thead>
							<tr>
								<th>{t('leaderboard.rank')}</th>
								<th></th>
								<th>{t('leaderboard.username')}</th>
								<th>{t('leaderboard.games_played')}</th>
								<th>{t('leaderboard.games_won')}</th>
								<th>{t('leaderboard.win_rate')}</th>
							</tr>
						</thead>
						<tbody>
							{rows.map((row, i) => {
								const winRate = row.gamesPlayed > 0
									? Math.round((row.gamesWon / row.gamesPlayed) * 100)
									: 0
								return (
									<tr
										key={row.username}
										className={`leaderboard-row${row.username === user?.username ? ' leaderboard-row--me' : ''}`}
										onClick={() => navigate(`/user/${row.username}`)}
									>
										<td className="leaderboard-rank">{i + 1}</td>
										<td>
											<img
												className="leaderboard-avatar"
												src={row.avatarPath ? `/backend${row.avatarPath}` : DEFAULT_AVATAR}
												alt={row.username}
											/>
										</td>
										<td>{row.username}</td>
										<td>{row.gamesPlayed}</td>
										<td>{row.gamesWon}</td>
										<td>{winRate}%</td>
									</tr>
								)
							})}
						</tbody>
					</table>
				)
			}
		</div>
	)
}

export default Leaderboard
