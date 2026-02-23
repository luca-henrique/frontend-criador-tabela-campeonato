import React from "react";
import { Trophy, Plus } from "lucide-react";
import { useChampionship } from "../../contexts/ChampionshipContext";
import { TeamManager } from "../molecules/TeamManager";
import { Button } from "../atoms/Button";

export const TeamList = () => {
  const { teams, addTeam, updateTeam, removeTeam } = useChampionship();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Trophy className="text-sports-accent" size={20} />
          Times Inscritos ({teams.length})
        </h3>
        <Button onClick={addTeam} size="sm" variant="secondary" icon={Plus}>
          Adicionar Time
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {teams.map((team) => (
          <TeamManager
            key={team.id}
            team={team}
            onUpdate={updateTeam}
            onRemove={removeTeam}
          />
        ))}
      </div>
    </div>
  );
};
