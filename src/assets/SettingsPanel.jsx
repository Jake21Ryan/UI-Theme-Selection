import { useSettings } from "../context/SettingsContext";

function SettingsPanel() {
  const {
    theme,
    language,
    setTheme,
    setLanguage,
    resetSettings,
  } = useSettings();

  return (
    <div>
      <h2>Settings</h2>

      {/* Theme Selector */}
      <div>
        <p>Theme:</p>
        <button
          onClick={() => setTheme("light")}
          disabled={theme === "light"}
        >
          Light
        </button>
        <button
          onClick={() => setTheme("dark")}
          disabled={theme === "dark"}
        >
          Dark
        </button>
      </div>

      {/* Language Selector */}
      <div>
        <p>Language:</p>
        <button
          onClick={() => setLanguage("en")}
          disabled={language === "en"}
        >
          EN
        </button>
        <button
          onClick={() => setLanguage("th")}
          disabled={language === "th"}
        >
          TH
        </button>
      </div>

      {/* Reset Button */}
      <div>
        <button onClick={resetSettings}>
          Reset Settings
        </button>
      </div>
    </div>
  );
}

export default SettingsPanel;
