import React from "react";
import { Settings, RefreshCw } from "lucide-react";
import { useChampionship } from "../../contexts/ChampionshipContext";
import { Card } from "../atoms/Card";
import { Input } from "../atoms/Input";
import { Button } from "../atoms/Button";

export const SettingsPanel = () => {
  const { config, setConfig, drawGroups } = useChampionship();

  return (
    <Card className="bg-gradient-to-br from-sports-card to-sports-navy/50 p-6">
      <div className="flex items-center gap-2 mb-6">
        <Settings className="text-sports-accent" />
        <h2 className="text-xl font-bold font-headings">
          Configuração do Torneio
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-bold text-sports-muted uppercase">
            Times por Grupo
          </label>
          <div className="flex items-center gap-2">
            <Input
              type="number"
              value={config.teamsPerGroup}
              onChange={(e) =>
                setConfig({ ...config, teamsPerGroup: Number(e.target.value) })
              }
              className="w-full font-mono text-center text-lg"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-sports-muted uppercase">
            Sets por Jogo
          </label>
          <div className="flex gap-2">
            {[2, 3].map((sets) => (
              <button
                key={sets}
                onClick={() => setConfig({ ...config, setsPerMatch: sets })}
                className={`flex-1 py-2 rounded-lg font-bold border ${
                  config.setsPerMatch === sets
                    ? "bg-sports-accent text-sports-navy border-sports-accent"
                    : "border-white/10 hover:bg-white/5"
                }`}
              >
                {sets} Sets
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-sports-muted uppercase">
            Pontos por Set
          </label>
          <div className="flex gap-2">
            {[15, 21].map((pts) => (
              <button
                key={pts}
                onClick={() => setConfig({ ...config, pointsPerSet: pts })}
                className={`flex-1 py-2 rounded-lg font-bold border ${
                  config.pointsPerSet === pts
                    ? "bg-sports-accent text-sports-navy border-sports-accent"
                    : "border-white/10 hover:bg-white/5"
                }`}
              >
                {pts}pts
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <Button onClick={drawGroups} size="lg" icon={RefreshCw}>
          Sortear Chaves e Jogos
        </Button>
      </div>
    </Card>
  );
};
