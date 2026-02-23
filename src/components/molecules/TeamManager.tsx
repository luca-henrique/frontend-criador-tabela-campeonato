import React, { useState } from "react";
import { UserPlus, X, Users } from "lucide-react";
import { Team } from "../../types";
import { Card } from "../atoms/Card";
import { Input } from "../atoms/Input";
import { Button } from "../atoms/Button";

interface TeamManagerProps {
  team: Team;
  onUpdate: (updatedTeam: Team) => void;
  onRemove: (teamId: number) => void;
}

export const TeamManager: React.FC<TeamManagerProps> = ({
  team,
  onUpdate,
  onRemove,
}) => {
  const [newPlayer, setNewPlayer] = useState("");

  const handleAddPlayer = () => {
    if (!newPlayer.trim()) return;
    onUpdate({
      ...team,
      players: [...team.players, newPlayer.trim()],
    });
    setNewPlayer("");
  };

  const handleRemovePlayer = (index: number) => {
    onUpdate({
      ...team,
      players: team.players.filter((_, i) => i !== index),
    });
  };

  return (
    <Card className="relative overflow-hidden group hover:border-sports-accent/30 transition-all">
      <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
        <Users size={64} />
      </div>

      <button
        onClick={() => onRemove(team.id)}
        className="absolute top-2 right-2 p-1.5 text-white/10 hover:text-red-500 hover:bg-white/5 rounded-lg transition-all opacity-0 group-hover:opacity-100 z-20"
        title="Remover Time"
      >
        <X size={16} />
      </button>

      <div className="relative z-10 space-y-4">
        <div>
          <div className="text-xs font-bold tracking-widest text-sports-accent mb-1 uppercase">
            Time #{team.id.toString().padStart(2, "0")}
          </div>
          <Input
            value={team.name}
            onChange={(e) => onUpdate({ ...team, name: e.target.value })}
            className="text-lg font-bold bg-transparent border-none px-0 focus:ring-0"
            placeholder="Nome do Time"
          />
        </div>

        <div className="space-y-2">
          {team.players.map((player, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between text-sm bg-white/5 p-2 rounded hover:bg-white/10 transition-colors"
            >
              <span className="text-gray-200">{player}</span>
              <button
                onClick={() => handleRemovePlayer(idx)}
                className="text-white/20 hover:text-red-400 transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>

        <div className="flex gap-2 pt-2 border-t border-white/5">
          <Input
            value={newPlayer}
            onChange={(e) => setNewPlayer(e.target.value)}
            placeholder="Novo Jogador..."
            className="text-xs py-1.5"
            onKeyDown={(e) => e.key === "Enter" && handleAddPlayer()}
          />
          <Button
            variant="secondary"
            size="sm"
            icon={UserPlus}
            onClick={handleAddPlayer}
            disabled={!newPlayer.trim()}
          />
        </div>
      </div>
    </Card>
  );
};
