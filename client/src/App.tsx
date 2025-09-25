import { Suspense } from "react";
import "@fontsource/inter";
import "./styles/grove.css";
import PatienceGrove from "./components/PatienceGrove";

function App() {
  return (
    <div className="app-container">
      <Suspense fallback={
        <div className="loading-screen">
          <div className="loading-text">Growing your grove...</div>
        </div>
      }>
        <PatienceGrove />
      </Suspense>
    </div>
  );
}

export default App;
