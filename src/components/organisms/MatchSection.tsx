import React from "react";
import { useChampionship } from "../../contexts/ChampionshipContext";
import { VolleyballMatch } from "../molecules/VolleyballMatch";

export const MatchSection = () => {
  const { groups, matches, config, updateMatchScore, finishMatch } =
    useChampionship();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
      {groups.map((group) => (
        <div key={group.id} className="space-y-4">
          <div className="flex items-center gap-4 mb-4">
            <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-2 flex-grow">
              {group.name}
            </h3>
            <span className="text-xs bg-sports-accent/10 text-sports-accent px-3 py-1 rounded-full border border-sports-accent/20">
              {config.setsPerMatch} Sets de {config.pointsPerSet}
            </span>
          </div>

          <div className="grid gap-4">
            {matches
              .filter((m) => m.groupId === group.id)
              .map((match) => (
                <VolleyballMatch
                  key={match.id}
                  match={match}
                  configPoints={config.pointsPerSet}
                  configSets={config.setsPerMatch}
                  onUpdateScore={updateMatchScore}
                  onFinishMatch={finishMatch}
                />
              ))}
          </div>
        </div>
      ))}
    </div>
  );
};
