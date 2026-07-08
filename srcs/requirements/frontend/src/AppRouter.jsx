import { useAuth } from './AuthContext';
import LoginPage, { LogoutButton } from './LoginPage';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import DrawBoard from './click_App.jsx'
import { Click, Draw } from './click_App.jsx'
import Fetcher from './backend_communication/Fetcher.jsx'
import Profile from './user/user_profile.jsx'
import Message from './Message.jsx'
import Broadcast from './backend_communication/Socketer'
import { initSocket } from './backend_communication/socket'

export default function AppRouter() {
	initSocket();
	const { user, loading } = useAuth();

	if (loading) return <p>Chargement...</p>;
	if (!user) return <LoginPage />;

	return (
		<>
			<LogoutButton />
			<Broadcast />
			<Fetcher />
			<Profile />
			<Message />
		</>
	);
}