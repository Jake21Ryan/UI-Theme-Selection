import Header from "./assets/Header";
import SettingsPanel from "./assets/SettingsPanel";
import PreviewCard from "./assets/PreviewCard";
import { useSettings } from "./context/SettingsContext";

function App() {
  const { theme } = useSettings();

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        <Header />
        <SettingsPanel />
        <PreviewCard />
      </div>
    </div>
  );
}

export default App;
