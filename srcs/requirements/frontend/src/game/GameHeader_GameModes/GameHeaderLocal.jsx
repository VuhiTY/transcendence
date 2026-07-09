import "../../styles/GamePage.css"
import { useTranslation } from 'react-i18next'
import freddyGoat from '../../assets/freddy.png'

function GameHeaderLocal () {
	const { t } = useTranslation();

	return (
		<div className="game-header-p2">
			<span className='p-name p2-name'>P2</span>
			<div className="avatar avatar-p2">
				<img src={freddyGoat} alt={t('game.right_player_alt')} />
			</div>
		</div>
	)
}

export default GameHeaderLocal;