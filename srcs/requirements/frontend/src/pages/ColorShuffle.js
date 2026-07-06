

function ColorShuffle() {
	const styles = getComputedStyle(document.documentElement);

	const colors = [
	styles.getPropertyValue("--color1").trim(),
	styles.getPropertyValue("--color2").trim(),
	styles.getPropertyValue("--color3").trim(),
	styles.getPropertyValue("--color4").trim(),
	styles.getPropertyValue("--color5").trim(),
	styles.getPropertyValue("--color6").trim(),
	styles.getPropertyValue("--color7").trim(),
	styles.getPropertyValue("--color8").trim()
	];

	let shuffled;

	do {
		shuffled = [...colors];

		// Fisher–Yates shuffle
		for (let i = shuffled.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
		}

	} while (shuffled.some((color, i) => i > 0 && color === shuffled[i - 1]));

	const root = document.documentElement;

	shuffled.forEach((color, i) => {
	root.style.setProperty(`--color${i + 1}`, color);
	});
}

export default ColorShuffle