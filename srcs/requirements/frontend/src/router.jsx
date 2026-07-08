import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import GameMenu from './game/GameMenu.jsx'
import Profile from './pages/Profile.jsx'
import Tournament from './pages/Tournament.jsx'
import Friends from './pages/Friends.jsx'
import UserPage from './pages/UserPage.jsx'
import Settings from './pages/Settings.jsx'
import NotFound from './pages/NotFound.jsx'
import FetcherPage from './pages/FetcherPage.jsx'
import TermsOfService from './pages/TermsOfService.jsx'
import { initSocket } from './backend_communication/socket'

// App router — maps URL paths to page components
function Router()
{
	initSocket();

	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/login" element={<Login />} />
				<Route path="/register" element={<Register />} />
				<Route path="/game" element={<GameMenu />} />
				<Route path="/profile" element={<Profile />} />
				<Route path="/tournament" element={<Tournament />} />
				<Route path="/friends" element={<Friends />} />
				<Route path="/user/:username" element={<UserPage />} />
				<Route path="/settings" element={<Settings />} />
				<Route path="/fetcher" element={<FetcherPage />} />
				<Route path="/terms" element={<TermsOfService />} />
				<Route path="*" element={<NotFound />} />
			</Routes>
			<footer style={{textAlign: 'center', padding: '1rem', marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '2rem'}}>
				<Link to="/terms">Terms of Service</Link>
				<Link to="/privacy">Privacy Policy</Link>
			</footer>
		</BrowserRouter>
	);
}

export default Router
