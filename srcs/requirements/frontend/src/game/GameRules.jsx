import "../styles/GamePage.css"
import { useTranslation } from 'react-i18next'

function GameRules ({ settings, setSettings, validate }) {
	const { t } = useTranslation();

	return (
		<div className="game-wrapper">
			<p className="settings-label">{t('game.rules_ball_speed')}</p>
			<div className="settings-group">
				<label>
					<input 
						type="radio" 
						name="ballSpeed" 
						value="very slow" 
						checked={settings.ballSpeed === 60}
						onChange={() => setSettings({...settings, ballSpeed: 60})}
					/>
					{t('game.rules_speed_very_slow')}
				</label>
				<label>
					<input
						type="radio"
						name="ballSpeed"
						value="slow"
						checked={settings.ballSpeed === 90}
						onChange={() => setSettings({...settings, ballSpeed: 90})}
					/>
					{t('game.rules_speed_slow')}
				</label>
				<label>
					<input
						type="radio"
						name="ballSpeed"
						value="default"
						checked={settings.ballSpeed === 120}
						onChange={() => setSettings({...settings, ballSpeed: 120})}
					/>
					{t('game.rules_speed_default')}
				</label>
				<label>
					<input
						type="radio"
						name="ballSpeed"
						value="fast"
						checked={settings.ballSpeed === 150}
						onChange={() => setSettings({...settings, ballSpeed: 150})}
					/>
					{t('game.rules_speed_fast')}
				</label>
				<label>
					<input
						type="radio"
						name="ballSpeed"
						value="very fast"
						checked={settings.ballSpeed === 180}
						onChange={() => setSettings({...settings, ballSpeed: 180})}
					/>
					{t('game.rules_speed_very_fast')}
				</label>
			</div>

			<p className="settings-label">{t('game.rules_paddle_speed')}</p>
			<div className="settings-group">
				<label>
					<input 
						type="radio" 
						name="paddleSpeed" 
						value="slow" 
						checked={settings.paddleSpeed === 80}
						onChange={() => setSettings({...settings, paddleSpeed: 80})}
					/>
					{t('game.rules_speed_snail')}
				</label>
				<label>
					<input
						type="radio"
						name="paddleSpeed"
						value="slow"
						checked={settings.paddleSpeed === 240}
						onChange={() => setSettings({...settings, paddleSpeed: 240})}
					/>
					{t('game.rules_speed_slow')}
				</label>
				<label>
					<input
						type="radio"
						name="paddleSpeed"
						value="slow"
						checked={settings.paddleSpeed === 480}
						onChange={() => setSettings({...settings, paddleSpeed: 480})}
					/>
					{t('game.rules_speed_default')}
				</label>
				<label>
					<input
						type="radio"
						name="paddleSpeed"
						value="slow"
						checked={settings.paddleSpeed === 720}
						onChange={() => setSettings({...settings, paddleSpeed: 720})}
					/>
					{t('game.rules_speed_fast')}
				</label>
			</div>

			<div className="settings-group">
				<label className="toggle-label">
					<input
						type="checkbox"
						checked={settings.endlessMode || false}
						onChange={(e) => setSettings({...settings, endlessMode: e.target.checked})}
					/>
					{t('game.rules_endless_mode')}: <span className={`toggle-value ${settings.endlessMode ? 'toggle-yes' : 'toggle-no'}`}>{t(settings.endlessMode ? 'common.yes' : 'common.no')}</span>
				</label>
			</div>
			{!settings.endlessMode ? (
				<div className="settings-group">
					<label>
						{t('game.rules_score_to_win')} :
						<input
							type="number"
							min="1"
							max="100"
							value={settings.scoreToWin}
							onChange={(e) => setSettings({...settings, scoreToWin: Number(e.target.value)})}
						/>
					</label>
				</div>
			) : (
				null
			)}
			<button className='btn-game' onClick={() => validate()}>{t('game.rules_validate')}</button>
		</div>
	);
}

export default GameRules;