import { createContext, useContext, useEffect, useState } from "react";
import { apiFetch } from "./api";
import getAny from './backend_communication/Get'

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		apiFetch('/auth/me')
		.then(setUser)
		.catch(() => setUser(null))
		.finally(() => setLoading(false));
	}, []);

	const login = async (identifier, password) => {
		try {
			await apiFetch('/auth/login', {
				method: 'POST',
				body: JSON.stringify({ identifier, password }),
			});
			const profile = await apiFetch('/auth/me');
			setUser(profile);
		} catch (e) {
			console.log('login error:', e.message);
		}
	};

	const logout = async () => {
		await apiFetch('/auth/logout', { method: 'POST' });
		setUser(null);
	};

	const update = async () => {
		const profile = await apiFetch('/auth/me');
		setUser(profile);
	}

	return (
		<AuthContext.Provider value={{ user, login, logout, loading, update }}>
			{children}
		</AuthContext.Provider>
	);
}

export const useAuth = () => {
	const ctx = useContext(AuthContext);
	if (!ctx) {
		console.log('useAuth must be used in an AuthProvider');
		return ;
	}
	return ctx;
};