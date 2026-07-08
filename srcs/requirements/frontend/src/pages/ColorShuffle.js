

function shuffleArray(arr) {
	const result = [...arr];
	for (let i = result.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[result[i], result[j]] = [result[j], result[i]];
	}
	return result;
}

function ColorShuffle() {
	const styles = getComputedStyle(document.documentElement);

	const setA = [
		styles.getPropertyValue("--color1").trim(),
		styles.getPropertyValue("--color2").trim(),
		styles.getPropertyValue("--color3").trim(),
		styles.getPropertyValue("--color4").trim()
	];

	const setB = [
		styles.getPropertyValue("--color5").trim(),
		styles.getPropertyValue("--color6").trim(),
		styles.getPropertyValue("--color7").trim(),
		styles.getPropertyValue("--color8").trim()
	];

	let shuffledA, shuffledB;

	do {
		shuffledA = shuffleArray(setA);
	} while (shuffledA.some((color, i) => color === setA[i]));
	do {
		shuffledB = shuffleArray(setB);
	} while (shuffledB.some((color, i) => color === setB[i]));

	while (shuffledA[3] === shuffledB[0]) {
		shuffledB = shuffleArray(setB);
	}

	const root = document.documentElement;
	const combined = [...shuffledA, ...shuffledB];

	combined.forEach((color, i) => {
		root.style.setProperty(`--color${i + 1}`, color);
	});
}

export default ColorShuffle