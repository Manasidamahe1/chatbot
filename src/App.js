import Chatbot from "./components/Chatbot";
import "./App.css";

function App() {
  return (
    <div className="app">
      <div className="chat-container">
        <div className="chat-header">💬 AI Assistant</div>
        <Chatbot />
      </div>
    </div>
  );
}

export default App;