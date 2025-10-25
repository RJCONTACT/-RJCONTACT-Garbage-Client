import React, { useState, FC } from 'react';
import ReactDOM from 'react-dom/client';
import { GoogleGenAI } from '@google/genai';

// --- COMPONENTS ---

const Tracker: FC = () => {
  return (
    <div className="card tracker-card" role="application" aria-label="Live Garbage Collection Tracker">
      <div className="tracker-map">
        <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0, zIndex: 1 }}>
          <path d="M 80, 50 C 150, 150 200, 20 280, 80" stroke="#4CAF50" strokeWidth="2.5" fill="none" strokeDasharray="5,5" />
        </svg>

        <div className="tracker-dot" aria-label="Garbage truck location"></div>

        <div className="zone indiranagar">
          <div className="location-pin">
            <div className="pin-icon"></div>
            <span className="pin-label">Indiranagar</span>
          </div>
        </div>
        <div className="zone jayanagar">
           <div className="location-pin">
            <div className="pin-icon"></div>
            <span className="pin-label">Jayanagar</span>
          </div>
        </div>
        <div className="zone whitefield">
           <div className="location-pin">
            <div className="pin-icon"></div>
            <span className="pin-label">Whitefield</span>
          </div>
        </div>
        <div className="zone koramangala">
           <div className="location-pin">
            <div className="pin-icon"></div>
            <span className="pin-label">Koramangala</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Settings: FC = () => {
  return (
    <>
      <div className="card" role="region" aria-labelledby="prefs-heading">
        <h2 id="prefs-heading">Notification Preferences</h2>
        <ToggleSwitch id="push" label="Push Notifications" defaultChecked={true} />
        <ToggleSwitch id="whatsapp" label="Whatsapp Notification" />
        <ToggleSwitch id="ring" label="Ring my phone" />
        <p style={{ fontSize: '0.9em', color: 'var(--text-light)'}}>
          Whatsapp messages and phone call alerts may incur charges from your carrier.
        </p>
      </div>
      <div className="card" role="region" aria-labelledby="location-heading">
        <h2 id="location-heading">Home & Zone</h2>
        <p>Set your home location to receive alerts for the correct zone.</p>
        <button className="primary" onClick={() => alert('Map functionality would be implemented here.')}>
          Set Home Location on Map
        </button>
      </div>
      <div className="card" role="region" aria-labelledby="smarthome-heading">
        <h2 id="smarthome-heading">Smart Home Integration</h2>
        <p>Receive alerts on your smart speakers.</p>
        <div style={{ display: 'flex', gap: '15px' }}>
          <button className="primary" onClick={() => alert('Alexa integration flow would start here.')}>Connect Alexa</button>
          <button className="primary" onClick={() => alert('Google Home integration flow would start here.')}>Connect Google Home</button>
        </div>
      </div>
    </>
  );
};

const ToggleSwitch: FC<{ id: string; label: string; defaultChecked?: boolean }> = ({ id, label, defaultChecked = false }) => {
  return (
    <div className="toggle-switch">
      <label htmlFor={id}>{label}</label>
      <label className="switch">
        <input type="checkbox" id={id} defaultChecked={defaultChecked} />
        <span className="slider"></span>
      </label>
    </div>
  );
};

const History: FC = () => {
  const notifications = [
    { id: 1, msg: "Garbage collection for Zone B completed.", time: "2024-07-29 10:15 AM" },
    { id: 2, msg: "Recycling collection for Zone B is scheduled for tomorrow.", time: "2024-07-28 04:00 PM" },
    { id: 3, msg: "Yard waste collection for Zone B has started.", time: "2024-07-22 09:05 AM" },
    { id: 4, msg: "Garbage collection for Zone B completed.", time: "2024-07-15 10:02 AM" },
    { id: 5, msg: "Recycling collection for Zone B is scheduled for tomorrow.", time: "2024-07-14 03:30 PM" },
  ];

  return (
    <div className="card" role="feed" aria-label="Notification History">
      <h2>Last 10 Notifications</h2>
      {notifications.map(n => (
        <div key={n.id} className="history-item" role="article">
          <p className="msg">{n.msg}</p>
          <p className="time">{n.time}</p>
        </div>
      ))}
    </div>
  );
};

const DeveloperZone: FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [generatedCode, setGeneratedCode] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const examplePrompts = [
    "Firestore schema for user preferences and notification history",
    "Firebase Cloud Function for sending FCM notifications to a specific zone",
    "Example Flutter code for a settings screen with toggle switches",
    "Node.js code to send a webhook request to IFTTT for an Alexa announcement",
  ];
  
  const handleGenerate = async () => {
    if (!prompt) {
      setError('Please enter a prompt to generate code.');
      return;
    }
    setIsLoading(true);
    setError('');
    setGeneratedCode('');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const response = await ai.models.generateContent({
          model: 'gemini-2.5-pro',
          contents: `You are a helpful code generation assistant for a home services app.
          Generate a code snippet for the following request.
          Use markdown for the code block.
          Request: "${prompt}"`,
      });
      
      const text = response.text.replace(/```/g, '').trim();
      const codeBlock = text.substring(text.indexOf('\n') + 1); // Remove first line which might be like 'javascript'
      setGeneratedCode(codeBlock);

    } catch (e) {
      console.error(e);
      setError('An error occurred while generating the code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleExampleClick = (example: string) => {
    setPrompt(example);
  };

  return (
    <div className="card" role="region" aria-labelledby="devzone-heading">
      <h2 id="devzone-heading">Developer Zone</h2>
      <p>Generate backend code snippets using the Gemini API. Try an example or write your own prompt.</p>
      
      <div style={{display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '15px'}}>
        {examplePrompts.map((p, i) => (
            <button key={i} onClick={() => handleExampleClick(p)} style={{background: 'none', border: '1px solid var(--primary-color)', color: 'var(--primary-color)', borderRadius: '15px', padding: '5px 10px', cursor: 'pointer'}}>
                {p}
            </button>
        ))}
      </div>
      
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="e.g., Generate a Firestore schema for user preferences"
        aria-label="Code generation prompt"
      />
      <button className="primary" onClick={handleGenerate} disabled={isLoading}>
        {isLoading ? 'Generating...' : 'Generate Code'}
      </button>

      {isLoading && <div className="loading-spinner" role="status" aria-label="Loading"></div>}
      {error && <div className="error-message" role="alert">{error}</div>}
      
      {generatedCode && (
        <div style={{ marginTop: '20px' }}>
          <h3>Generated Code:</h3>
          <pre><code>{generatedCode}</code></pre>
        </div>
      )}
    </div>
  );
};

// --- MAIN APP ---

const App: FC = () => {
  const [activeTab, setActiveTab] = useState<'tracker' | 'settings' | 'history' | 'devzone'>('tracker');

  return (
    <>
      <header>
        <h1>CleanReach Home</h1>
      </header>
      <nav>
        <button onClick={() => setActiveTab('tracker')} className={activeTab === 'tracker' ? 'active' : ''} aria-pressed={activeTab === 'tracker'}>Tracker</button>
        <button onClick={() => setActiveTab('settings')} className={activeTab === 'settings' ? 'active' : ''} aria-pressed={activeTab === 'settings'}>Settings</button>
        <button onClick={() => setActiveTab('history')} className={activeTab === 'history' ? 'active' : ''} aria-pressed={activeTab === 'history'}>History</button>
        <button onClick={() => setActiveTab('devzone')} className={activeTab === 'devzone' ? 'active' : ''} aria-pressed={activeTab === 'devzone'}>Developer Zone</button>
      </nav>
      <main className="container">
        {activeTab === 'tracker' && <Tracker />}
        {activeTab === 'settings' && <Settings />}
        {activeTab === 'history' && <History />}
        {activeTab === 'devzone' && <DeveloperZone />}
      </main>
    </>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(<App />);