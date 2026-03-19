import React from "react";
import PlayersList from "./components/PlayersList";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <div>
      <h1 className="main-title">FIFA Players Cards</h1>
      <PlayersList />
    </div>
  );
}

export default App;
