import Flow from "./pages/flow/Flow"
import Write from "./pages/write/Write"

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Flow />} />
        <Route path="/:username" element={<Flow />} />
        <Route path="/write" element={<Write />} />
        <Route path="/write/:username/:id" element={<Write />} />
      </Routes>
    </Router>
  );
}

export default App;
