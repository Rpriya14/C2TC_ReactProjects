import React, { useState } from 'react';
import './App.css';

function App() {
  // state for counter
  const [count, setCount] = useState(0);

  // state for hover box color
  const [isHovered, setIsHovered] = useState(false);

  // state for text input
  const [text, setText] = useState('');

  return (
    <div className="event-app">
      <h1>ReactJS Event Handling 🎯</h1>

      {/* Click Counter */}
      <div className="section">
        <h2>🖱️ Click Counter</h2>
        <button onClick={() => setCount(count + 1)}>Click Me</button>
        <p className="result">Count: {count}</p>
      </div>

      {/* Hover Box */}
      <div className="section">
        <h2>🎨 Hover Color Change</h2>
        <div
          className="hover-box"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            backgroundColor: isHovered ? '#4caf50' : '#ff9800',
            transition: '0.3s',
          }}
        >
          Hover Me
        </div>
        <p className="result">
          {isHovered ? 'You are hovering! 😎' : 'Not hovering 🙃'}
        </p>
      </div>

      {/* Text Input */}
      <div className="section">
        <h2>✍️ Live Text Display</h2>
        <input
          type="text"
          placeholder="Type something..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <p className="result">You typed: {text}</p>
      </div>
    </div>
  );
}

export default App;
