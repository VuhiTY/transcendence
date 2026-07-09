import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { apiFetch } from '../api'
import '../styles/pages.css'
import '../styles/Friends.css'
import { useFriends } from './useFriends'
import { socket } from '../backend_communication/socket'

const DEFAULT_AVATAR = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='35' r='22' fill='%23aaa'/><ellipse cx='50' cy='85' rx='35' ry='25' fill='%23aaa'/></svg>`

function Friends() {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const [friends, setFriends]   = useState([]);
	const [pending, setPending]   = useState([]);
	const [addInput, setAddInput] = useState('');
	const [feedback, setFeedback] = useState(null);
	const [awaiting, setAwaiting] = useState(false);
	const { listStatus } = useFriends();

	const load = async () => {
		try {
			const [fr, pe] = await Promise.all([
				apiFetch('/dbUser/myUser/friends'),
				apiFetch('/dbUser/myUser/pendingRequests'),
			])
			setFriends([
				...(fr?.sentFriendships ?? []).map(f => f.receiver),
				...(fr?.receivedFriendships ?? []).map(f => f.sender),
			])
			setPending(pe ?? [])
		} catch {}
		socket.emit("friendStatus");
	}

	useEffect(() => { load() }, [])

	const handleAdd = async () => {
		setFeedback(null)
		try {
			const res = await apiFetch('/dbUser/friend/new', {
				method: 'POST',
				body: JSON.stringify({ username: addInput.trim() }),
			})
			if (!res) throw new Error()
			setAddInput('')
			setFeedback({ type: 'success', msg: t('friends.add_success') })
			load()
		} catch {
			setFeedback({ type: 'error', msg: t('friends.add_error') })
		}
	}

	const handleAccept = async (username) => {
		await apiFetch('/dbUser/friend/accept', { method: 'POST', body: JSON.stringify({ username }) })
		load()
	}

	const handleDeny = async (username) => {
		await apiFetch('/dbUser/friend/deny', { method: 'POST', body: JSON.stringify({ username }) })
		load()
	}

	const handleDelete = async (username) => {
		setAwaiting(true);
		await apiFetch('/dbUser/friend/delete', { method: 'POST', body: JSON.stringify({ username }) })
		setAwaiting(false);
		load()
	}

	return (
		<div className="page">
			{/*<Link to="/" className="profile-back">{t('common.back')}</Link>*/}
			<h1>{t('friends.title')}</h1>

			<div className="friends-add">
				<input
					value={addInput}
					onChange={e => setAddInput(e.target.value)}
					onKeyDown={e => e.key === 'Enter' && handleAdd()}
					placeholder={t('friends.add_placeholder')}
				/>
				<button onClick={handleAdd} disabled={!addInput.trim()}>{t('friends.add_btn')}</button>
			</div>
			{feedback && <p className={`friends-feedback friends-feedback--${feedback.type}`}>{feedback.msg}</p>}

			<h2>{t('friends.pending_title')}</h2>
			{pending.length === 0
				? <p className="friends-empty">{t('friends.no_pending')}</p>
				: pending.map(p => (
					<div key={p.sender.username} className="friends-row">
						<img
							src={p.sender.avatarPath ? `/backend${p.sender.avatarPath}` : DEFAULT_AVATAR}
							className="friends-avatar"
							onClick={() => navigate(`/user/${p.sender.username}`)}
							alt={p.sender.username}
						/>
						<span className="friends-name">{p.sender.username}</span>
						<button onClick={() => handleAccept(p.sender.username)}>{t('friends.accept')}</button>
						<button onClick={() => handleDeny(p.sender.username)}>{t('friends.deny')}</button>
					</div>
				))
			}

			<h2>{t('friends.your_friends')}</h2>
			{friends.length === 0
				? <p className="friends-empty">{t('friends.no_friends')}</p>
				: friends.map(f => (
					<div key={f.username} className="friends-row">
						<img
							src={f.avatarPath ? `/backend${f.avatarPath}` : DEFAULT_AVATAR}
							className="friends-avatar"
							onClick={() => navigate(`/user/${f.username}`)}
							alt={f.username}
						/>
						<span className="friends-name">{f.username} - {t(listStatus?.get(f.username) === 'online' ? 'friends.status_online' : 'friends.status_offline')}</span>
						{awaiting == true ?
						<button>. . .</button>
						:
						<button onClick={() => handleDelete(f.username)}>{t('friends.delete')}</button>
						}
					</div>
				))
			}
		</div>
	)
}

export default Friends
