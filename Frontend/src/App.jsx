
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import SchemeDetail from './pages/SchemeDetail';
import ProfileSetup from './pages/ProfileSetup';
import Header from './components/layout/Header';
import SectorSchemes from './pages/SectorSchemes';
import Howitworks from './pages/Howitworks';
import AboutUs from './pages/AboutUs';
import Profile from './pages/Profile';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="text-center py-10">Loading...</div>;
  return user ? children : <Navigate to="/login" />;
};


const App = () => {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-light flex flex-col">
          {/* <Header /> */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/how-it-works" element={<Howitworks />}/>
              <Route path='/about' element={<AboutUs />}/>
              <Route path="/dashboard" element={
                <Dashboard />
              } />
              <Route path="/sector/:sectorId" element={<SectorSchemes/>} />
              <Route path="/scheme/:id" element={<SchemeDetail />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/profile-setup" element={
                <ProfileSetup />
              } />
            </Routes>
          </main>
        </div>
      </AuthProvider>
    </Router>
  );
};

export default App;