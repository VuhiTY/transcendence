import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import '../styles/pages.css'
import '../styles/Home.css'
import { useAuth } from '../AuthContext.jsx';

// Login page — email + password form
function Login()
{
	const { update } = useAuth();
	const { t } = useTranslation();
	const [identifier, setIdentifier] = useState('');
	const [password, setPassword] = useState('');
	const [wrongLogin, setWrongLogin] = useState(false);

	// Placeholder —> no backend actaully made
	async function handleSubmit(event)
	{
		event.preventDefault();
		const res = await fetch('/backend/auth/login', {
			method: 'POST',
			headers: { 'Content-type': 'application/json' },
			body: JSON.stringify({ identifier, password }),
		});
		if (res.ok) {
			await update();
			window.location.href = "/";
		}
		else
		{
			console.log('not logged in :(', await res.json());
			setWrongLogin(true);
		}
	}

	return (
		<div className="page bg-color" style={{background: 'linear-gradient(180deg, var(--block-neutral-color) 0%, var(--block-neutral-color) 100%)', color: 'white'}}>
			<h1>{t('login.title')}</h1>
			<form onSubmit={handleSubmit}>
				<label>{t('login.identifier_label')}</label>
				<br />
				<input
					type="text"
					value={identifier}
					onChange={(e) => setIdentifier(e.target.value)}
					required
				/>
				<br /><br />
				<label>{t('login.password_label')}</label>
				<br />
				<input
					type="password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					required
				/>
				<br /><br />
				<button type="submit" className="btn shiny-btn" style={{ "--base": "var(--color3)" }} >{t('login.submit')}</button>
			</form>
			{wrongLogin ? (<h4>{t('login.login_failed')}</h4>) : (null)}
			<p>{t('login.no_account')} <Link to="/register">{t('login.register_link')}</Link></p>
			<Link to="/">{t('common.back')}</Link>
		</div>
	);
}

export default Login
