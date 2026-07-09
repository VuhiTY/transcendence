import "../../styles/GamePage.css"
import freddyGoat from '../../assets/freddy.png'

const DEFAULT_AVATAR = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='35' r='22' fill='%23aaa'/><ellipse cx='50' cy='85' rx='35' ry='25' fill='%23aaa'/></svg>`

function GameHeaderLocal({ username, avatar, rand }) {

	return (
		<div className="game-header-p2">
			<span className='p-name p2-name'>anti {username}</span>
			<div className="avatar avatar-p2">
				<img src={avatar ? `/backend${avatar}` : (rand > 0.1 ? DEFAULT_AVATAR : freddyGoat)} alt="player 2 " style={{ filter: 'invert(1)' }} />
			</div>
		</div>
	)
}

export default GameHeaderLocal;
