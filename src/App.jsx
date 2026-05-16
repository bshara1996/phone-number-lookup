import { useState, useEffect } from "react";
import "./App.css";
import LiveClock from "./components/LiveClock/LiveClock";
import { validatePhoneNumber } from "./services/phoneService";
import Footer from "./components/footer/Footer";

function App() {
  // State for input, results, error, and loading
  const [phoneNumber, setPhoneNumber] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Validate phone number via service
  const handleValidate = async () => {
    setIsLoading(true);
    setResult(null);
    setError("");

    try {
      const data = await validatePhoneNumber(phoneNumber);
      setResult(data);
    } catch (err) {
      setError(err.message || "Failed to connect to validation service.");
    } finally {
      setIsLoading(false);
    }
  };

  // Trigger validation on Enter key
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleValidate();
    }
  };

  // Reset form
  const handleClear = () => {
    setPhoneNumber("");
    setResult(null);
    setError("");
  };

  return (
    <div className="app">
      <h1 className="title">📱 Phone Number LookUp</h1>

      <div className="container">
        <p className="subtitle">
          Enter a phone number with country code (+972..., +1..., +44..., etc.)
        </p>

        {/* Input Section */}
        <div className="input-container">
          <input
            type="text"
            className="phone-input"
            placeholder="Enter Phone Number..."
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            onKeyUp={handleKeyPress}
            disabled={isLoading}
          />
          <button
            className="validate-button"
            onClick={handleValidate}
            disabled={isLoading || !phoneNumber.trim()}
          >
            {isLoading ? "⏳ Validating..." : "✅ Validate"}
          </button>
          <button
            className="clear-button"
            onClick={handleClear}
            disabled={isLoading}
          >
            🗑️ Clear
          </button>
        </div>

        {/* Initial Validation Rules */}
        {!result && !error && (
          <div className="validation-rules">
            <h3>✓ Validation Rules:</h3>
            <ul>
              <li>Only numeric digits are allowed.</li>
              <li>No spaces, dashes, or special characters are allowed.</li>
              <li>
                May start with a '+' followed by the country code, or just the
                digits.
              </li>
              <li>Must include the country code if starting with '+'.</li>
              <li>Minimum of 7 digits, maximum of 15 digits.</li>
              <li>
                Examples: +972501234567, +16502530000, +442071234567, 0501234567
              </li>
            </ul>
          </div>
        )}

        {isLoading && (
          <div className="loading">⏳ Validating phone number...</div>
        )}

        {error && (
          <div className="error-message">
            <span className="error-icon">⚠️</span>
            {error}
          </div>
        )}

        {/* Results Display */}
        {result && (
          <div className="info-card">
            <h3>✨ Validation Results</h3>
            <div className="result-grid">
              <div className="result-item">
                <span className="result-label">🌍 International:</span>
                <span className="result-value">
                  {result.international_number}
                </span>
              </div>

              <div className="result-item">
                <span className="result-label">📞 Local:</span>
                <span className="result-value">{result.local_number}</span>
              </div>

              <div className="result-item">
                <span className="result-label">🌐 Country:</span>
                <span className="result-value">
                  {result.country}, {result.phone_region}
                </span>
              </div>

              <div className="result-item">
                <span className="result-label">🆔 Country Code:</span>
                <span className="result-value">
                  {result.country_code} ({result.country_prefix})
                </span>
              </div>

              <div className="result-item">
                <span className="result-label">📡 Carrier:</span>
                <span className="result-value">
                  {result.carrier || "Unknown"}
                </span>
              </div>

              <div className="result-item">
                <span className="result-label">📱 Type:</span>
                <span className="result-value">
                  {result.phone_type === "fixed_line"
                    ? "Fixed Line"
                    : result.phone_type.replace(/^./, (c) => c.toUpperCase())}
                </span>
              </div>

              {result.timezones && result.timezones.length > 0 && (
                <div className="result-item timezone-container">
                  <div className="result-label">🕐 Timezone(s):</div>
                  <div className="result-value timezone-list">
                    {result.timezones.map((tz, index) => (
                      <LiveClock key={index} timezone={tz} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default App;
