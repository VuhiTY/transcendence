export interface stats {
	gamesPlayed: number;
	gamesWon: number;
	totalScore: number;
}

export interface achievement {
	key: string;
	name: string;
	description: string;
	check: (stats: stats) => boolean;
}

export const ACHIEVEMENTS: achievement[] = [
	{ key: 'one_game', name: 'First look', description: 'Play your first game', check: stats => stats.gamesPlayed >= 1 },
	{ key: 'one_win', name: 'Baby steps', description: 'Win your first game', check: stats => stats.gamesWon >= 1 },
	{ key: 'ten_games', name: 'So, you come here often?', description: 'Play 10 games', check: stats => stats.gamesPlayed >= 10 },
	{ key: 'ten_wins', name: 'Veteran', description: 'Win 10 games', check: stats => stats.gamesWon >= 10 },
	{ key: 'fifty_wins', name: 'Champion', description: 'Win 50 games', check: stats => stats.gamesWon >= 50 },
	{ key: 'ten_score', name: 'Minimum wage', description: 'Reach a total score of 10', check: stats => stats.totalScore >= 10},
	{ key: 'fortytwo_score', name: 'Rubber duck', description: 'Reach a total score of 42', check: stats => stats.totalScore >= 42 },
	{ key: 'hundred_score', name: 'hehe number go up', description: 'Reach a total score of 100', check: stats => stats.totalScore >= 100 },
];
