import React from "react";
import { useChampionship } from "../../contexts/ChampionshipContext";
import { StandingsTable } from "./StandingsTable";

export const StandingsSection = () => {
  const { groups, getStandings } = useChampionship();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
      {groups.map((group) => (
        <StandingsTable
          key={group.id}
          groupName={group.name}
          standings={getStandings(group.id)}
        />
      ))}
    </div>
  );
};
