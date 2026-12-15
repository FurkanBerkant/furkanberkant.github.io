import {isLocalPreview} from "./previewMode";
import React from "react";
import {BrowserRouter, HashRouter} from "react-router-dom";
import Portfolio2026 from "./Portfolio2026";

const Router = isLocalPreview ? HashRouter : BrowserRouter;

function App() {
  return (
    <Router>
      <Portfolio2026 />
    </Router>
  );
}

export default App;
