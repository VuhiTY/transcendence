import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import GameMenu from './game/GameMenu.jsx'
import GamePage from './game/GamePage.jsx'
import Profile from './pages/Profile.jsx'
import Friends from './pages/Friends.jsx'
import Leaderboard from './pages/Leaderboard.jsx'
import MatchHistory from './pages/MatchHistory.jsx'
import UserPage from './pages/UserPage.jsx'
import NotFound from './pages/NotFound.jsx'
import FetcherPage from './pages/FetcherPage.jsx'
import TermsOfService from './pages/TermsOfService.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import { LogoutButton } from './LoginPage.jsx'
import { initSocket } from './backend_communication/socket'

// App router, maps URL paths to page components
function Router()
{
	initSocket();
	const { t } = useTranslation();

	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/login" element={<Login />} />
				<Route path="/register" element={<Register />} />
				<Route path="/game" element={<GamePage />} />
				<Route path="/menu" element={<GameMenu />} />
				<Route path="/profile" element={<Profile />} />
				<Route path="/friends" element={<Friends />} />
				<Route path="/leaderboard" element={<Leaderboard />} />
				<Route path="/history" element={<MatchHistory />} />
				<Route path="/user/:username" element={<UserPage />} />
				<Route path="/fetcher" element={<FetcherPage />} />
				<Route path="/terms" element={<TermsOfService />} />
				<Route path="/privacy" element={<PrivacyPolicy />} />
				<Route path="*" element={<NotFound />} />
			</Routes>
				<LogoutButton />
			<footer style={{textAlign: 'center', padding: '1rem', marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '2rem'}}>
				<Link to="/terms">{t('footer.terms')}</Link>
				<Link to="/privacy">{t('footer.privacy')}</Link>
			</footer>
		</BrowserRouter>
	);
}

export default Router
