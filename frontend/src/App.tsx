import { Routes, Route } from 'react-router-dom';
import Login from './pages/login'     
import Dashboard from './pages/dashboard'; 

function App() {
  return (
    <Routes>
      {/* 1. Default Route: Show Login Page */}
      <Route path="/" element={<Login />} />
      
      {/* 2. Dashboard Route: Show Trading Screen */}
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;