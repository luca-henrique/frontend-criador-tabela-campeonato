import React, { createContext, useContext, useState, ReactNode } from "react";
import { Team, Match, Group, SetScore, TournamentConfig } from "../types";

interface ChampionshipContextData {
  teams: Team[];
  groups: Group[];
  matches: Match[];
  config: TournamentConfig;
  activeTab: string;

  setConfig: (config: TournamentConfig) => void;
  setActiveTab: (tab: string) => void;

  addTeam: () => void;
  removeTeam: (teamId: number) => void;
  updateTeam: (team: Team) => void;

  drawGroups: () => void;
  updateMatchScore: (
    matchId: number,
    setIndex: number,
    field: keyof SetScore,
    value: string
  ) => void;
  finishMatch: (matchId: number) => void;

  getStandings: (groupId: number) => any[]; // Typed as any[] for now, can be improved
}

const ChampionshipContext = createContext<ChampionshipContextData>(
  {} as ChampionshipContextData
);

const INITIAL_TEAMS: Team[] = [
  { id: 1, name: "TIME 01", players: ["HENRIQUE", "MILTON"] },
  { id: 2, name: "TIME 02", players: ["ROSCA", "DIEGO"] },
  { id: 3, name: "TIME 03", players: ["ELCYO", "JOAO"] },
  { id: 4, name: "TIME 04", players: ["RIAN"] },
  { id: 5, name: "TIME 05", players: ["ARTUR", "NETO"] },
  { id: 6, name: "TIME 06", players: ["MAGO", "MATHEUS"] },
  { id: 7, name: "TIME 07", players: ["BRUNO", "DANIEL"] },
  { id: 8, name: "TIME 08", players: ["JEAN", "KLEDSON"] },
];

export const ChampionshipProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [teams, setTeams] = useState<Team[]>(INITIAL_TEAMS);
  const [groups, setGroups] = useState<Group[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [config, setConfig] = useState<TournamentConfig>({
    teamsPerGroup: 4,
    setsPerMatch: 2,
    pointsPerSet: 21,
  });
  const [activeTab, setActiveTab] = useState("setup");

  const addTeam = () => {
    const newId =
      teams.length > 0 ? Math.max(...teams.map((t) => t.id)) + 1 : 1;
    setTeams([
      ...teams,
      {
        id: newId,
        name: `TIME ${newId.toString().padStart(2, "0")}`,
        players: [],
      },
    ]);
  };

  const removeTeam = (teamId: number) => {
    setTeams((prev) => prev.filter((t) => t.id !== teamId));
  };

  const updateTeam = (updatedTeam: Team) => {
    setTeams((prev) =>
      prev.map((t) => (t.id === updatedTeam.id ? updatedTeam : t))
    );
  };

  // --- SMART SCHEDULING ALGORITHM ---
  const generateExhaustiveMatches = (
    groupTeams: Team[],
    groupId: number,
    groupName: string,
    startId: number
  ) => {
    const rawMatches: Omit<Match, "id">[] = [];

    // 1. Generate All Combinations (Round Robin)
    for (let i = 0; i < groupTeams.length; i++) {
      for (let j = i + 1; j < groupTeams.length; j++) {
        const initialSets: SetScore[] = Array(config.setsPerMatch).fill({
          scoreA: "",
          scoreB: "",
        });
        rawMatches.push({
          groupId,
          groupName,
          teamA: groupTeams[i],
          teamB: groupTeams[j],
          sets: initialSets,
          finished: false,
        });
      }
    }

    // 2. Sort to minimize consecutive games
    const sortedMatches: Match[] = [];
    let pool = [...rawMatches];
    let matchId = startId;

    while (pool.length > 0) {
      let candidateIndex = 0;
      if (sortedMatches.length > 0) {
        const lastMatch = sortedMatches[sortedMatches.length - 1];
        const idealMatchIndex = pool.findIndex(
          (m) =>
            m.teamA.id !== lastMatch.teamA.id &&
            m.teamA.id !== lastMatch.teamB.id &&
            m.teamB.id !== lastMatch.teamA.id &&
            m.teamB.id !== lastMatch.teamB.id
        );
        if (idealMatchIndex !== -1) candidateIndex = idealMatchIndex;
      }
      const match = pool.splice(candidateIndex, 1)[0];
      sortedMatches.push({ ...match, id: matchId++ });
    }
    return sortedMatches;
  };

  const drawGroups = () => {
    const shuffled = [...teams].sort(() => 0.5 - Math.random());
    const newGroups: Group[] = [];
    let allMatches: Match[] = [];
    let matchCounter = 1;

    for (let i = 0; i < shuffled.length; i += config.teamsPerGroup) {
      const groupTeams = shuffled.slice(i, i + config.teamsPerGroup);
      const groupName = `Grupo ${String.fromCharCode(65 + newGroups.length)}`;
      const groupId = newGroups.length + 1;

      newGroups.push({ id: groupId, name: groupName, teams: groupTeams });

      const groupMatches = generateExhaustiveMatches(
        groupTeams,
        groupId,
        groupName,
        matchCounter
      );
      allMatches = [...allMatches, ...groupMatches];
      matchCounter += groupMatches.length;
    }

    setGroups(newGroups);
    setMatches(allMatches);
    setActiveTab("matches");
  };

  const updateMatchScore = (
    matchId: number,
    setIndex: number,
    field: keyof SetScore,
    value: string
  ) => {
    setMatches((prev) =>
      prev.map((match) => {
        if (match.id !== matchId) return match;
        const newSets = [...match.sets];
        newSets[setIndex] = {
          ...newSets[setIndex],
          [field]: value === "" ? "" : Number(value),
        };
        return { ...match, sets: newSets };
      })
    );
  };

  const finishMatch = (matchId: number) => {
    setMatches((prev) =>
      prev.map((match) =>
        match.id === matchId ? { ...match, finished: true } : match
      )
    );
  };

  // --- STATS ENGINE ---
  const getStandings = (groupId: number) => {
    const group = groups.find((g) => g.id === groupId);
    if (!group) return [];

    const stats = group.teams.map((team) => ({
      ...team,
      points: 0,
      played: 0,
      wins: 0,
      losses: 0,
      setsWon: 0,
      setsLost: 0,
      pointsDiff: 0,
    }));

    matches
      .filter((m) => m.groupId === groupId && m.finished)
      .forEach((match) => {
        const teamA = stats.find((t) => t.id === match.teamA.id)!;
        const teamB = stats.find((t) => t.id === match.teamB.id)!;

        const hasScore = match.sets.some(
          (s) => s.scoreA !== "" || s.scoreB !== ""
        );
        if (!hasScore) return;

        teamA.played++;
        teamB.played++;

        let setsA = 0;
        let setsB = 0;

        match.sets.forEach((set) => {
          const sA = Number(set.scoreA || 0);
          const sB = Number(set.scoreB || 0);

          teamA.pointsDiff += sA - sB;
          teamB.pointsDiff += sB - sA;

          if (sA > sB) setsA++;
          if (sB > sA) setsB++;
        });

        teamA.setsWon += setsA;
        teamA.setsLost += setsB;
        teamB.setsWon += setsB;
        teamB.setsLost += setsA;

        if (setsA > setsB) {
          teamA.wins++;
          teamA.points += 3;
          teamB.losses++;
        } else if (setsB > setsA) {
          teamB.wins++;
          teamB.points += 3;
          teamA.losses++;
        } else {
          teamA.points += 1;
          teamB.points += 1;
        }
      });

    return stats.sort(
      (a, b) =>
        b.points - a.points ||
        b.wins - a.wins ||
        b.setsWon - b.setsLost - (a.setsWon - a.setsLost) ||
        b.pointsDiff - a.pointsDiff
    );
  };

  return (
    <ChampionshipContext.Provider
      value={{
        teams,
        groups,
        matches,
        config,
        activeTab,
        setConfig,
        setActiveTab,
        addTeam,
        removeTeam,
        updateTeam,
        drawGroups,
        updateMatchScore,
        finishMatch,
        getStandings,
      }}
    >
      {children}
    </ChampionshipContext.Provider>
  );
};

export const useChampionship = () => useContext(ChampionshipContext);
