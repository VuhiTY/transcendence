import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { apiFetch } from '../api'
import { useAuth } from '../AuthContext'
import '../styles/pages.css'
import '../styles/Leaderboard.css'
import '../styles/MatchHistory.css'

const DEFAULT_AVATAR = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='35' r='22' fill='%23aaa'/><ellipse cx='50' cy='85' rx='35' ry='25' fill='%23aaa'/></svg>`

function MatchHistory() {
	const { t } = useTranslation()
	const navigate = useNavigate()
	const { user } = useAuth()

	const [matches, setMatches] = useState([])
	const [loading, setLoading] = useState(true)
	const [error,   setError]   = useState(null)

	useEffect(() => {
		apiFetch('/match/myHistory')
			.then(data => setMatches(data ?? []))
			.catch(e => setError(e.message))
			.finally(() => setLoading(false))
	}, [])

	if (loading) return <div className="page"><p>{t('common.loading')}</p></div>
	if (error)   return <div className="page"><p className="profile-error">{error}</p><Link to="/">{t('common.back')}</Link></div>

	return (
		<div className="page bg-color">
			<Link to="/" className="profile-back">{t('common.back')}</Link>
			<h1>{t('history.title')}</h1>

			{matches.length === 0
				? <p className="friends-empty">{t('history.empty')}</p>
				: (
					<table className="leaderboard-table">
						<thead>
							<tr>
								<th></th>
								<th>{t('history.opponent')}</th>
								<th>{t('history.score')}</th>
								<th>{t('history.result')}</th>
								<th>{t('history.mode')}</th>
								<th>{t('history.date')}</th>
							</tr>
						</thead>
						<tbody>
							{matches.map(match => {
								const myId = Number(user?.id)
								const isPlayer1 = match.player1Id === myId
								const opponent = isPlayer1 ? match.player2 : match.player1
								const myScore = isPlayer1 ? match.player1Score : match.player2Score
								const opponentScore = isPlayer1 ? match.player2Score : match.player1Score
								const won = match.winnerId === myId

								return (
									<tr
										key={match.id}
										className="leaderboard-row"
										onClick={() => opponent?.username && navigate(`/user/${opponent.username}`)}
									>
										<td>
											<img
												className="leaderboard-avatar"
												src={opponent?.avatarPath ? `/backend${opponent.avatarPath}` : DEFAULT_AVATAR}
												alt={opponent?.username}
											/>
										</td>
										<td className="history-opponent-name">{opponent?.username}</td>
										<td>{myScore} - {opponentScore}</td>
										<td>
											<span className={`history-result-badge history-result-badge--${won ? 'win' : 'loss'}`}>
												{t(won ? 'history.result_win' : 'history.result_loss')}
											</span>
										</td>
										<td>{t(match.gameMode === 'online' ? 'game.mode_online' : 'game.mode_local')}</td>
										<td>{new Date(match.overAt).toLocaleDateString()}</td>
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

export default MatchHistory
