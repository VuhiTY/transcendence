import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import '../styles/pages.css'

// Register page :
// -> username
// -> email
// -> password
function Register()
{
	const { t } = useTranslation();
	const [username, setUsername] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [taken, setTaken] = useState(false);

	// Placeholder for the mmoent
	async function handleSubmit(event)
	{
		event.preventDefault();
		const res = await fetch('/backend/auth/register', {
			method: 'POST',
			headers: { 'Content-type': 'application/json' },
			body: JSON.stringify({ username, email, password }),
		});
		if (res.ok) {
			window.location.href = "/";
		}
		else
		{
			console.log('no new user :(', await res.json());
			setTaken(true);
		}
	}

	return (
		<div className="page bg-color" style={{background: 'linear-gradient(180deg, var(--block-neutral-color) 0%, var(--block-neutral-color) 100%)', color: 'white'}}>
			<h1>{t('register.title')}</h1>
			<form onSubmit={handleSubmit}>
				<label>{t('register.username_label')}</label>
				<br />
				<input
					type="text"
					value={username}
					onChange={(e) => setUsername(e.target.value)}
					required
				/>
				<br /><br />
				<label>{t('register.email_label')}</label>
				<br />
				<input
					type="email"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					required
				/>
				<br /><br />
				<label>{t('register.password_label')}</label>
				<br />
				<input
					type="password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					required
				/>
				<br /><br />
				<button type="submit" className="btn shiny-btn" style={{ "--base": "var(--color3)" }}>{t('register.submit')}</button>
			</form>
			{taken ? (<h4>{t('register.login_fail')}</h4>) : (null)}
			{/* {taken ? (<h4>Username/Email taken</h4>) : (null)} */}
			<p>{t('register.already_account')} <Link to="/login">{t('register.login_link')}</Link></p>
			<Link to="/">{t('common.back')}</Link>
		</div>
	);
}

export default Register
