import { useSettings } from "../context/SettingsContext";

function PreviewCard() {
  const { theme, language } = useSettings();

  return (
    <div>
      <h2>Preview</h2>

      <p>
        <strong>Current Theme:</strong> {theme}
      </p>

      <p>
        <strong>Current Language:</strong> {language}
      </p>

      <p>
        {language === "en"
          ? "This is your preference preview."
          : "นี่คือหน้าตัวอย่างการตั้งค่า"}
      </p>
    </div>
  );
}

export default PreviewCard;
