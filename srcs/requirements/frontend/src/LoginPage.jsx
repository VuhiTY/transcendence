import { useState } from 'react';
import { useAuth } from './AuthContext';

export function LogoutButton() {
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
			<button onClick={handleLogout}>Se déconnecter</button>
			{error && <p>{error}</p>}
		</div>
	);
}
