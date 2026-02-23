import { ChampionshipProvider } from "./contexts/ChampionshipContext";
import { DashboardTemplate } from "./components/templates/DashboardTemplate";

export default function App() {
  return (
    <ChampionshipProvider>
      <DashboardTemplate />
    </ChampionshipProvider>
  );
}
