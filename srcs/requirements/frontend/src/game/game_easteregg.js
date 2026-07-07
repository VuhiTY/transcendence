import { socket } from "../backend_communication/socket";

let done1 = false;
const buffer1 = { current: [] };
const buffer2 = { current: [] };
const buffer3 = { current: [] };

let churchAudio = null;

function checkSequence(e, sequence, buffer, done, sfx, onComplete) {
	if (done) return false;
	
	const nextExpected = sequence[buffer.current.length];
	
	if (e.key === nextExpected) {
		buffer.current.push(e.key);
		if (sfx !== null) {
			const interestingaudio = new Audio(sfx);
			interestingaudio.volume = 0.1;
			interestingaudio.play();
		}
		
		if (buffer.current.length === sequence.length) {
			buffer.current = [];
			onComplete();
			return true;
		}
	} else {
		buffer.current = [];
	}
	return false;
}

export function easter_egg(e) {
	if (checkSequence(e, ["D","E","L","T","A","R","U","N","E"], buffer1, done1, '/Audio/SFX_interesting.ogg', () => {
		churchAudio = new Audio('/Audio/SFX_eastereggfound.ogg');
		churchAudio.volume = 0.1;
		churchAudio.onended = () => {
			churchAudio = new Audio(
				Math.random() < 0.2
					? '/Audio/SFX_church_zone3.mp3'
					: '/Audio/SFX_dogsong.ogg');
			churchAudio.volume = 0.2;
			churchAudio.loop = true;
			churchAudio.play();
		};
		churchAudio.play();
	})) return;
	
	checkSequence(e, ["e","g","g"], buffer2, false, null, () => {
		const audio = new Audio('/Audio/SFX_egg.mp3');
		audio.volume = 0.2;
		audio.play();
	});

	checkSequence(e, ["S","T","O","P"], buffer3, false, null, () => {
		if (churchAudio) {
			churchAudio.pause();
			churchAudio.currentTime = 0;
			churchAudio = null;
		}
	});
}