import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import NavBar from '../components/NavBar';
import './Home.css';

const Home = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="home-page landing">
        <div className="landing-container">
          <div className="landing-brand">
            <div className="landing-brand-icon">🏥</div>
            <h1>MediSlot</h1>
            <p>Your trusted clinic appointment booking system</p>
          </div>
          <div className="landing-actions">
            <Link to="/login" className="landing-btn primary">
              Login
            </Link>
            <Link to="/register" className="landing-btn secondary">
              Register
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <NavBar />
      <div className="home-page dashboard">
        <div className="dashboard-container">
          <div className="welcome-section">
            <h1>Welcome back, {user.name}! 👋</h1>
            <p>Manage your healthcare appointments with ease</p>
          </div>

          <div className="dashboard-cards">
            <Link to="/book" className="dashboard-card">
              <div className="card-icon">📅</div>
              <h3>Book Appointment</h3>
              <p>Schedule a new consultation with our doctors</p>
            </Link>

            <Link to="/my-appointments" className="dashboard-card">
              <div className="card-icon">📋</div>
              <h3>My Appointments</h3>
              <p>View and manage your appointments</p>
            </Link>

            {user.role === 'doctor' && (
              <Link to="/doctor" className="dashboard-card">
                <div className="card-icon">🩺</div>
                <h3>Doctor Panel</h3>
                <p>Manage patient appointments</p>
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
