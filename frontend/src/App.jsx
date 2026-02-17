import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Attendance from './pages/Attendance';
import Reports from './pages/Reports';

function Navigation() {
  const location = useLocation();
  
  return (
    <nav className="nav">
      <ul>
        <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>Dashboard</Link></li>
        <li><Link to="/students" className={location.pathname === '/students' ? 'active' : ''}>Students</Link></li>
        <li><Link to="/attendance" className={location.pathname === '/attendance' ? 'active' : ''}>Attendance</Link></li>
        <li><Link to="/reports" className={location.pathname === '/reports' ? 'active' : ''}>Reports</Link></li>
      </ul>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <div className="container">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<Students />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;