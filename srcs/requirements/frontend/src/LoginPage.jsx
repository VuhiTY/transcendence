import { useTranslation } from 'react-i18next'
import { useState } from 'react';
import { useAuth } from './AuthContext';

export function LogoutButton() {
	const { t } = useTranslation();
	const { logout } = useAuth();
	const [error, setError] = useState(null);

	const handleLogout = async () => {
		try {
			await logout();
		} catch (e) {
			setError(e.message);
		}
	};

	return (
		<div>
			<br />
			<button className='btn-game btn-leave' onClick={handleLogout}>{t('login.logout')}</button>
			{error && <p>{error}</p>}
		</div>
	);
}
