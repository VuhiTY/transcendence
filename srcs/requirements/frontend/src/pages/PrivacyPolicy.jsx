import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
// PrivacyPolicy.jsx
// Last updated: July 2026

function PrivacyPolicy() {
	const { t } = useTranslation()

    return (
		<div className="page bg-color" style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem', lineHeight: '1.7', background: 'linear-gradient(180deg, var(--block-neutral-color) 0%, var(--block-neutral-color) 100%)' }}>
			<Link to="/" className="profile-back">{t('common.back')}</Link>
            <h1>Privacy Policy</h1>
            <p><em>Last updated: July 2026</em></p>

            <p>
                This Privacy Policy explains how <strong>Transcendence</strong> collects, uses,
                stores, and protects your personal data. It applies to all users of the application
                and is written in accordance with the Swiss Federal Act on Data Protection
                (nFADP / revDSG), in force since September 1, 2023.
            </p>
            <p>
                By using Transcendence, you acknowledge that you have read and understood this
                Privacy Policy.
            </p>

            <hr />

            <h2>1. Data Controller</h2>
            <p>
                Transcendence is a student project developed at <strong>42 Lausanne</strong>,
                Switzerland. The development team acts as the data controller for the purposes
                of this Privacy Policy.
            </p>
            <p>
                For any questions or requests regarding your personal data, you may contact
                the development team through the application or via 42 Lausanne.
            </p>

            <hr />

            <h2>2. Data We Collect</h2>
            <p>We collect and store the following personal data:</p>

            <h3>2.1 Account Information</h3>
            <ul>
                <li><strong>Username</strong> — chosen by you at registration.</li>
                <li><strong>Email address</strong> — used for account identification.</li>
                <li><strong>Password</strong> — stored in hashed form. We never store your password in plain text.</li>
                <li><strong>Profile avatar</strong> — an image you may optionally upload.</li>
            </ul>

            <h3>2.2 Game Data</h3>
            <ul>
                <li><strong>Game history</strong> — records of games played, including results.</li>
                <li><strong>Statistics</strong> — performance data such as wins, losses, and scores.</li>
                <li><strong>Achievements</strong> — unlocked achievements based on your activity.</li>
            </ul>

            <h3>2.3 Social Data</h3>
            <ul>
                <li><strong>Friend list</strong> — the list of users you have added as friends.</li>
                <li><strong>Chat messages</strong> — messages sent in game rooms are visible to all users present in that room.</li>
            </ul>

            <h3>2.4 Technical Data</h3>
            <ul>
                <li><strong>Session cookies</strong> — used to keep you logged in between visits.</li>
                <li><strong>Session storage</strong> — used temporarily during gameplay to store game state (e.g., current game mode). This data is cleared when you close your browser tab.</li>
            </ul>

            <hr />

            <h2>3. How We Use Your Data</h2>
            <p>Your personal data is used solely for the following purposes:</p>
            <ul>
                <li>Creating and managing your user account.</li>
                <li>Enabling you to play Pong in its various game modes.</li>
                <li>Displaying your statistics, achievements, and game history on your profile.</li>
                <li>Managing your friend list and social interactions.</li>
                <li>Keeping you authenticated via session cookies.</li>
                <li>Improving the application based on usage patterns.</li>
            </ul>
            <p>
                We do not use your data for advertising, profiling, or any commercial purpose.
            </p>

            <hr />

            <h2>4. Data Sharing</h2>
            <p>
                We do not sell, rent, or share your personal data with any third parties.
                All data is stored and processed internally within the Transcendence application.
                No external analytics services, advertising networks, or data brokers have
                access to your information.
            </p>

            <hr />

            <h2>5. Cookies and Session Storage</h2>

            <h3>5.1 Authentication Cookies</h3>
            <p>
                We use cookies to remember that you are logged in. These cookies are essential
                for the application to function correctly and cannot be disabled while using
                Transcendence. They do not track your activity across other websites.
            </p>

            <h3>5.2 Session Storage</h3>
            <p>
                We use your browser's session storage to temporarily store game-related
                information (such as your current game mode) during an active session.
                This data is automatically deleted when you close your browser tab and
                is never transmitted to our servers.
            </p>

            <hr />

            <h2>6. Data Retention</h2>
            <p>
                Your personal data is retained for as long as your account remains active.
                We do not automatically delete inactive accounts at this time.
            </p>
            <p>
                If you wish to have your account and associated data permanently deleted,
                you must contact the development team directly (see Section 9).
                Upon receiving your request, we will delete your data within a reasonable
                timeframe.
            </p>

            <hr />

            <h2>7. Data Security</h2>
            <p>
                We take reasonable technical measures to protect your personal data, including:
            </p>
            <ul>
                <li>Passwords are stored using secure hashing algorithms.</li>
                <li>Access to the database is restricted to authorized systems only.</li>
                <li>Communications between your browser and the application are protected.</li>
            </ul>
            <p>
                However, as Transcendence is a student project and not a commercial service,
                we cannot guarantee absolute security. You use the application at your own risk.
            </p>

            <hr />

            <h2>8. Your Rights</h2>
            <p>
                Under the Swiss Federal Act on Data Protection (nFADP), you have the following rights:
            </p>
            <ul>
                <li><strong>Right of access</strong> — you may request a copy of the personal data we hold about you.</li>
                <li><strong>Right to rectification</strong> — you may correct inaccurate data directly in your account settings.</li>
                <li><strong>Right to erasure</strong> — you may request the deletion of your account and all associated data by contacting the development team.</li>
                <li><strong>Right to restriction</strong> — you may request that we limit the processing of your data in certain circumstances.</li>
                <li><strong>Right to data portability</strong> — you may request a copy of your data in a structured, machine-readable format.</li>
            </ul>
            <p>
                To exercise any of these rights, please contact the development team
                through the application or via 42 Lausanne.
            </p>

            <hr />

            <h2>9. Contact</h2>
            <p>
                For any questions, concerns, or requests regarding this Privacy Policy
                or your personal data, please contact the Transcendence development team
                through the application or via 42 Lausanne, Switzerland.
            </p>

            <hr />

            <h2>10. Changes to This Policy</h2>
            <p>
                We may update this Privacy Policy from time to time. Any changes will be
                reflected within the application with an updated date at the top of this page.
                Continued use of Transcendence after changes are posted constitutes your
                acceptance of the revised Privacy Policy.
            </p>

            <hr />

            <p><em>
                This Privacy Policy has been drafted in accordance with Swiss law,
                in particular the Swiss Federal Act on Data Protection (nFADP / revDSG)
                in force since September 1, 2023.
            </em></p>
        </div>
    );
}

export default PrivacyPolicy;