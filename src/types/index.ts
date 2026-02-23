export interface Player {
    id: string;
    name: string;
}

export interface Team {
    id: number;
    name: string;
    players: string[];
}

export interface SetScore {
    scoreA: number | '';
    scoreB: number | '';
}

export interface Match {
    id: number;
    groupId: number;
    groupName: string;
    teamA: Team;
    teamB: Team;
    sets: SetScore[];
    finished: boolean;
    winnerId?: number | null; // ID of winning team or null for draw
}

export interface Group {
    id: number;
    name: string;
    teams: Team[];
}

export interface TournamentConfig {
    teamsPerGroup: number;
    pointsPerSet: number; // 15 or 21
    setsPerMatch: number; // 2 or 3
}
