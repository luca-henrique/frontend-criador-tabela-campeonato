import React from "react";
import { Card } from "../atoms/Card";

// Using 'any' for now to speed up migration, ideally would compute full stats in parent
interface StandingsTableProps {
  groupName: string;
  standings: any[];
}

export const StandingsTable: React.FC<StandingsTableProps> = ({
  groupName,
  standings,
}) => {
  return (
    <Card className="overflow-hidden p-0">
      <div className="p-4 bg-white/5 border-b border-white/5">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span className="w-2 h-6 bg-sports-accent rounded-full inline-block"></span>
          Classificação {groupName}
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-center">
          <thead className="text-xs text-sports-muted uppercase bg-black/20 border-b border-white/5">
            <tr>
              <th className="px-2 md:px-4 py-4 text-left font-semibold">
                Time
              </th>
              <th className="px-1 md:px-2 py-4 font-semibold text-sports-accent">
                PTS
              </th>
              <th
                className="px-1 md:px-2 py-4 font-semibold text-white/40"
                title="Jogos"
              >
                J
              </th>
              <th
                className="px-1 md:px-2 py-4 font-semibold text-sports-success"
                title="Vitórias"
              >
                V
              </th>
              <th
                className="px-1 md:px-2 py-4 font-semibold text-red-400"
                title="Derrotas"
              >
                D
              </th>
              <th
                className="px-1 md:px-2 py-4 font-semibold text-blue-300"
                title="Sets Vencidos"
              >
                SV
              </th>
              <th
                className="px-1 md:px-2 py-4 font-semibold text-white/40"
                title="Pontos Volei (Saldo)"
              >
                SP
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {standings.map((team, index) => (
              <tr key={team.id} className="hover:bg-white/5 transition-colors">
                <td className="px-4 py-3 text-left font-bold text-white">
                  {index + 1}º {team.name}
                </td>
                <td className="px-2 py-3 font-bold text-lg text-sports-accent">
                  {team.points}
                </td>
                <td className="px-2 py-3 text-white/60">{team.played}</td>
                <td className="px-2 py-3 text-sports-success font-medium">
                  {team.wins}
                </td>
                <td className="px-2 py-3 text-red-400/80">{team.losses}</td>
                <td className="px-2 py-3 text-blue-300 font-mono">
                  {team.setsWon}:{team.setsLost}
                </td>
                <td className="px-2 py-3 text-white/60 font-mono">
                  {team.pointsDiff > 0
                    ? `+${team.pointsDiff}`
                    : team.pointsDiff}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
