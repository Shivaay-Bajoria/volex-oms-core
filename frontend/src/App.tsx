import { Routes, Route } from 'react-router-dom';
import Login from './pages/login'     
import Dashboard from './pages/dashboard'; 
import Analytics from './pages/analytics';

function App() {
  return (
    <Routes>
      {/* 1. Default Route: Show Login Page */}
      <Route path="/" element={<Login />} />
      
      {/* 2. Dashboard Route: Show Trading Screen */}
      <Route path="/dashboard" element={<Dashboard />} />

      {/*3. Analytical Route: Show Analytical Page*/}
      <Route path='/analytics' element={<Analytics />} />
    </Routes>
  );
}

export default App;