import React from "react";
import { Check, Trophy } from "lucide-react";
import { Match, SetScore } from "../../types";
import { Card } from "../atoms/Card";
import { Button } from "../atoms/Button";

interface VolleyballMatchProps {
  match: Match;
  configPoints: number;
  configSets: number;
  onUpdateScore: (
    matchId: number,
    setIndex: number,
    field: keyof SetScore,
    value: string
  ) => void;
  onFinishMatch: (matchId: number) => void;
}

export const VolleyballMatch: React.FC<VolleyballMatchProps> = ({
  match,
  configPoints,
  configSets,
  onUpdateScore,
  onFinishMatch,
}) => {
  // Logic to determine if a set is validly finished
  const isSetValid = (set: SetScore, isTieBreak: boolean) => {
    const sA = Number(set.scoreA);
    const sB = Number(set.scoreB);
    const target = isTieBreak ? 15 : configPoints;

    if (sA < target && sB < target) return false; // Neither reached target
    if (Math.abs(sA - sB) < 2) return false; // Not win by 2
    return true; // Someone reached target + 2 points ahead
  };

  // Logic to calculate current sets stats
  let setsA = 0;
  let setsB = 0;
  match.sets.forEach((set, idx) => {
    const isTieBreak = configSets === 3 && idx === 2;
    if (isSetValid(set, isTieBreak)) {
      if (Number(set.scoreA) > Number(set.scoreB)) setsA++;
      else setsB++;
    }
  });

  const winnerId =
    setsA > setsB ? match.teamA.id : setsB > setsA ? match.teamB.id : null;
  const isMatchDecided =
    setsA > configSets / 2 ||
    setsB > configSets / 2 ||
    setsA + setsB === configSets;

  return (
    <Card
      className={`p-4 border-l-4 transition-all ${
        match.finished
          ? "border-l-sports-success opacity-90 bg-sports-success/5"
          : "border-l-sports-accent"
      }`}
    >
      <div className="flex flex-col gap-4">
        {/* Teams Header */}
        <div className="flex justify-between items-center relative gap-2">
          {/* Team A */}
          <div
            className={`flex-1 text-right transition-opacity min-w-0 ${
              match.finished && winnerId !== match.teamA.id ? "opacity-40" : ""
            }`}
          >
            <div className="font-bold text-sm md:text-lg text-white leading-tight flex items-center justify-end gap-1 md:gap-2 break-words">
              <span className="truncate">{match.teamA.name}</span>
              {match.finished && winnerId === match.teamA.id && (
                <Trophy size={14} className="text-yellow-400 shrink-0" />
              )}
            </div>
            {setsA > 0 && (
              <span className="text-[10px] md:text-xs text-sports-accent font-bold block">
                {setsA} Sets
              </span>
            )}
          </div>

          <span className="px-1 md:px-3 text-sports-muted text-[8px] md:text-[10px] font-bold uppercase tracking-widest shrink-0">
            VS
          </span>

          {/* Team B */}
          <div
            className={`flex-1 text-left transition-opacity min-w-0 ${
              match.finished && winnerId !== match.teamB.id ? "opacity-40" : ""
            }`}
          >
            <div className="font-bold text-sm md:text-lg text-white leading-tight flex items-center gap-1 md:gap-2 break-words">
              {match.finished && winnerId === match.teamB.id && (
                <Trophy size={14} className="text-yellow-400 shrink-0" />
              )}
              <span className="truncate">{match.teamB.name}</span>
            </div>
            {setsB > 0 && (
              <span className="text-[10px] md:text-xs text-sports-accent font-bold block">
                {setsB} Sets
              </span>
            )}
          </div>
        </div>

        {/* Sets Inputs */}
        <div
          className={`flex justify-center gap-3 ${
            match.finished ? "pointer-events-none opacity-80" : ""
          }`}
        >
          {match.sets.map((set, idx) => {
            const isTieBreak = configSets === 3 && idx === 2;
            const isValid = isSetValid(set, isTieBreak);
            const targetPoints = isTieBreak ? 15 : configPoints;

            // Winner highlight for this set
            const aWon = isValid && Number(set.scoreA) > Number(set.scoreB);
            const bWon = isValid && Number(set.scoreB) > Number(set.scoreA);

            return (
              <div key={idx} className="flex flex-col items-center gap-1 group">
                <span
                  className={`text-[9px] uppercase font-bold tracking-wider ${
                    isTieBreak ? "text-yellow-400" : "text-sports-muted"
                  }`}
                >
                  {isTieBreak ? "Tie Break" : `Set ${idx + 1}`}
                </span>
                <div
                  className={`
                    flex items-center gap-1 p-1.5 rounded-lg border transition-all
                    ${
                      isValid
                        ? "bg-sports-success/10 border-sports-success/30"
                        : "bg-black/20 border-white/5 group-hover:border-white/20"
                    }
                 `}
                >
                  <input
                    type="number"
                    value={set.scoreA}
                    onChange={(e) =>
                      onUpdateScore(match.id, idx, "scoreA", e.target.value)
                    }
                    className={`w-9 text-center bg-transparent font-mono font-bold outline-none no-spinner 
                       ${aWon ? "text-sports-success" : "text-white"}
                     `}
                    placeholder="0"
                  />
                  <span className="text-white/20 text-xs">:</span>
                  <input
                    type="number"
                    value={set.scoreB}
                    onChange={(e) =>
                      onUpdateScore(match.id, idx, "scoreB", e.target.value)
                    }
                    className={`w-9 text-center bg-transparent font-mono font-bold outline-none no-spinner
                       ${bWon ? "text-sports-success" : "text-white"}
                     `}
                    placeholder="0"
                  />
                </div>
                {/* Visual helper for max points */}
                {!match.finished && (
                  <div className="text-[9px] text-white/20 h-3">
                    {Number(set.scoreA) >= targetPoints - 1 ||
                    Number(set.scoreB) >= targetPoints - 1
                      ? "Match Point!"
                      : ""}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Action Footer */}
        {!match.finished && isMatchDecided && (
          <div className="animate-fade-in-up flex justify-center mt-1">
            <Button
              size="sm"
              variant="primary"
              className="bg-green-600 hover:bg-green-500 shadow-green-500/20"
              icon={Check}
              onClick={() => onFinishMatch(match.id)}
            >
              Finalizar Jogo
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
};
