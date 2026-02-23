import { useChampionship } from "../../contexts/ChampionshipContext";
import Layout from "../Layout";
import TabNavigation from "../TabNavigation";
import { SettingsPanel } from "../organisms/SettingsPanel";
import { TeamList } from "../organisms/TeamList";
import { MatchSection } from "../organisms/MatchSection";
import { StandingsSection } from "../organisms/StandingsSection";

export const DashboardTemplate = () => {
  const { activeTab, setActiveTab, groups } = useChampionship();

  return (
    <Layout>
      <TabNavigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        disabledStates={{
          matches: groups.length === 0,
          standings: groups.length === 0,
        }}
      />

      {activeTab === "setup" && (
        <div className="animate-fade-in space-y-8">
          <SettingsPanel />
          <TeamList />
        </div>
      )}

      {activeTab === "matches" && <MatchSection />}

      {activeTab === "standings" && <StandingsSection />}
    </Layout>
  );
};
