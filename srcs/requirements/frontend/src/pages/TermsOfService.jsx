import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
// TermsOfService.jsx
// Last updated: July 2026

function TermsOfService() {
	const { t } = useTranslation()

    return (
        <div className="page bg-color" style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem', lineHeight: '1.7', background: 'linear-gradient(180deg, var(--block-neutral-color) 0%, var(--block-neutral-color) 100%)' }}>
			<Link to="/" className="profile-back">{t('common.back')}</Link>
			<h1>Terms of Service</h1>
            <p><em>Last updated: July 2026</em></p>

            <p>
                Welcome to <strong>Transcendence</strong>. By accessing or using this application,
                you agree to be bound by these Terms of Service. Please read them carefully.
                If you do not agree to these terms, you must not use this application.
            </p>

            <hr />

            <h2>1. Acceptance of Terms</h2>
            <p>
                By creating an account or using Transcendence, you confirm that you are at least
                <strong> 16 years old</strong> and that you accept these Terms of Service in full.
                If you are under 16, you are not permitted to use this application.
            </p>
            <p>
                These Terms are governed by Swiss law, in particular the Swiss Federal Act on
                Data Protection (nFADP / revDSG), in force since September 1, 2023.
            </p>

            <hr />

            <h2>2. Description of the Service</h2>
            <p>
                Transcendence is a web-based application offering the following features:
            </p>
            <ul>
                <li>A Pong game playable in local multiplayer, solo training mode, and solo mode against an AI bot.</li>
                <li>Real-time in-room chat, visible to all users present in the same game room.</li>
                <li>User accounts with login, profile customization, and avatar upload.</li>
                <li>Game history, statistics, and an achievement system.</li>
                <li>A friend list system.</li>
                <li>Multi-language support (English, French, German, Arabic).</li>
            </ul>
            <p>
                The application does not operate external online servers for matchmaking.
                Multiplayer sessions occur locally between users sharing the same network or device.
            </p>

            <hr />

            <h2>3. User Accounts</h2>
            <p>
                To access certain features, you must create an account. You agree to:
            </p>
            <ul>
                <li>Provide accurate and truthful information during registration.</li>
                <li>Keep your login credentials confidential and not share them with others.</li>
                <li>Be solely responsible for any activity that occurs under your account.</li>
                <li>Notify us immediately if you suspect unauthorized use of your account.</li>
            </ul>
            <p>
                We reserve the right to suspend or delete accounts that violate these Terms.
            </p>

            <hr />

            <h2>4. Acceptable Use</h2>
            <p>You agree not to use Transcendence to:</p>
            <ul>
                <li>Harass, threaten, or harm other users.</li>
                <li>Post or transmit offensive, discriminatory, or illegal content through the chat system.</li>
                <li>Attempt to exploit bugs, cheat, or manipulate the game in an unfair manner.</li>
                <li>Attempt to gain unauthorized access to other accounts or the server infrastructure.</li>
                <li>Use the application for any commercial purpose without prior written consent.</li>
            </ul>
            <p>
                Violations of these rules may result in immediate account suspension without notice.
            </p>

            <hr />

            <h2>5. User-Generated Content</h2>
            <p>
                You may upload content such as a profile avatar and send messages in the in-room chat.
                By doing so, you grant Transcendence a non-exclusive, royalty-free license to store
                and display that content within the application.
            </p>
            <p>
                You are solely responsible for the content you submit. You must not upload or share
                content that is illegal, offensive, or infringes the rights of third parties.
                We reserve the right to remove any content that violates these Terms.
            </p>

            <hr />

            <h2>6. Intellectual Property</h2>
            <p>
                All elements of the Transcendence application — including its design, code, graphics,
                and features — are the property of its developers. Unauthorized reproduction,
                distribution, or modification is prohibited.
            </p>
            <p>
                Pong is a concept originally created by Atari. Transcendence is an independent
                student project and is not affiliated with or endorsed by Atari.
            </p>

            <hr />

            <h2>7. Privacy and Data Protection</h2>
            <p>
                The collection and processing of your personal data is described in our{' '}
                <a href="/privacy">Privacy Policy</a>.
                By using this application, you acknowledge and accept our data practices as
                described therein.
            </p>
            <p>
                In accordance with the Swiss nFADP, you have the right to access, correct,
                and request deletion of your personal data at any time.
            </p>

            <hr />

            <h2>8. Disclaimer of Warranties</h2>
            <p>
                Transcendence is provided <strong>"as is"</strong> and <strong>"as available"</strong>,
                without any warranty of any kind, express or implied. We do not guarantee that the
                application will be available at all times, error-free, or free from security vulnerabilities.
            </p>
            <p>
                This application is a student project developed at 42 Lausanne and is not intended
                for commercial or production use.
            </p>

            <hr />

            <h2>9. Limitation of Liability</h2>
            <p>
                To the fullest extent permitted by Swiss law, the developers of Transcendence shall
                not be liable for any indirect, incidental, or consequential damages arising from
                your use of the application, including but not limited to loss of data,
                loss of game progress, or any harm resulting from interactions with other users.
            </p>

            <hr />

            <h2>10. Modifications to the Terms</h2>
            <p>
                We reserve the right to update these Terms of Service at any time.
                Any changes will be posted within the application with an updated date.
                Continued use of Transcendence after changes are posted constitutes your
                acceptance of the revised Terms.
            </p>

            <hr />

            <h2>11. Termination</h2>
            <p>
                You may stop using the application at any time. We reserve the right to
                terminate or suspend your access to Transcendence at our discretion,
                particularly in the event of a violation of these Terms.
            </p>

            <hr />

            <h2>12. Governing Law and Jurisdiction</h2>
            <p>
                These Terms of Service are governed by Swiss law. Any dispute arising from
                the use of Transcendence shall be subject to the exclusive jurisdiction of
                the courts of the Canton of Vaud, Switzerland.
            </p>

            <hr />

            <h2>13. Contact</h2>
            <p>
                If you have any questions regarding these Terms of Service, you may contact
                the development team through the application or via the 42 Lausanne school.
            </p>

            <hr />

            <p><em>
                These Terms of Service have been drafted in accordance with Swiss law,
                including the Swiss Federal Act on Data Protection (nFADP) and applicable
                consumer protection regulations.
            </em></p>
        </div>
    );
}

export default TermsOfService;