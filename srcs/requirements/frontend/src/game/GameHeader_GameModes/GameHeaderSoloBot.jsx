import "../../styles/GamePage.css"
import freddyGoat from '../../assets/freddy.png'
import Matt from '../../assets/matt.jpg'

function GameHeaderSoloBot () {

	return (
		<div className="game-header-p2">
			<span className='p-name p2-name'>PPPB</span>
			<div className="avatar avatar-p2">
				<img src={Matt} alt="PPPB " />
			</div>
		</div>
	)
}

export default GameHeaderSoloBot;