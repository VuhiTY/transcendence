import "../../styles/GamePage.css"
import wall from "../../assets/wall2.jpg"
import { useTranslation } from 'react-i18next'

function GameHeaderSoloTraining () {
	const { t } = useTranslation();

	return (
		<div className="game-header-p2">
			<span className='p-name p2-name'>{t('game.a_wall')}</span>
			<div className="avatar avatar-p2">
				<img src={wall} alt="wall " />
			</div>
		</div>
	)
}

export default GameHeaderSoloTraining;