import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(formData);
      navigate('/');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to connect to the server. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (email, password, type) => {
    setError('');
    setLoading(true);
    setFormData({ email, password });

    try {
      await login({ email, password });
      navigate('/');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Demo login failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-brand">
          <div className="auth-brand-icon">🏥</div>
          <h1>MediSlot</h1>
          <p>Clinic Appointment Booking System</p>
        </div>

        <div className="auth-card">
          <h2>Welcome Back</h2>
          <p className="auth-subtitle">Log in to your account</p>

          {error && <div className="auth-error">{error}</div>}

          {/* Demo Login Section */}
          <div className="demo-login-section">
            <p className="demo-label">🎯 Quick Demo Login:</p>
            <div className="demo-buttons">
              <button
                type="button"
                className="demo-btn demo-patient"
                onClick={() => handleDemoLogin('demo.patient@medislot.com', 'DemoPatient@123', 'patient')}
                disabled={loading}
              >
                👤 Patient Demo
              </button>
              <button
                type="button"
                className="demo-btn demo-doctor"
                onClick={() => handleDemoLogin('amit@medislot.com', 'Doctor@123', 'doctor')}
                disabled={loading}
              >
                👨‍⚕️ Doctor Demo
              </button>
            </div>
          </div>

          <div className="divider">
            <span>OR</span>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
            </div>

            <button type="submit" className="auth-submit-btn" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Don't have an account? <Link to="/register">Register here</Link>
            </p>
          </div>
        </div>

        <div className="auth-info">
          <p><strong>Demo Mode Active</strong></p>
          <p>Patient: demo.patient@medislot.com / DemoPatient@123</p>
          <p>Doctor: amit@medislot.com / Doctor@123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
