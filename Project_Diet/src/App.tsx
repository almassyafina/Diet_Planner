import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';  
import Hitung from './pages/kalkulator/Hitung';
import AiPlanner from './pages/goals/AiPlanner';





function App() {
  return (
    <Router>
      <Routes>
        
        <Route path="/" element={<Hitung />} />
        <Route path="/planner" element={<AiPlanner />} />

      </Routes>
    </Router>
  );
}

export default App;
