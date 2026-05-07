import "./App.css";

function App() {
  const messages = [
    import.meta.env.VITE_MSG1,
    import.meta.env.VITE_MSG2,
    import.meta.env.VITE_MSG3,
    import.meta.env.VITE_MSG4,
    import.meta.env.VITE_MSG5,
  ];

  return (
    <div className="container">
      <div className="card">
        <h1>Secret Manager Demo</h1>

        <p className="subtitle">
          React + Environment Variables + Netlify
        </p>

        <div className="message-grid">
          {messages.map((msg, index) => (
            <div className="message-box" key={index}>
              <span className="number">0{index + 1}</span>
              <p>{msg}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;