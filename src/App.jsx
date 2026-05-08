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
      <h1 className="title">Secret Manager Demo</h1>
      <p className="subtitle">
        React + Environment Variables + Netlify
      </p>

      <div className="cards">
        {messages.map((msg, index) => (
          <div className="card" key={index}>
            {msg}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;