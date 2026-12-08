import { useState, useEffect } from 'react';
import { appointmentService } from '../services/appointmentService';
import AppointmentCard from '../components/AppointmentCard';
import LoadingSpinner from '../components/LoadingSpinner';
import NavBar from '../components/NavBar';
import './MyAppointments.css';

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [filters, setFilters] = useState({
    status: 'all',
    visitType: 'all',
  });

  useEffect(() => {
    fetchAppointments();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [appointments, filters]);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await appointmentService.getMyAppointments();
      setAppointments(response.data || []);
    } catch (err) {
      if (err.response?.status === 401) {
        // Handled by axios interceptor - will redirect to login
        return;
      }
      setError('Failed to load appointments. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...appointments];

    // Status filter
    if (filters.status !== 'all') {
      filtered = filtered.filter((app) => app.status === filters.status);
    }

    // Visit type filter
    if (filters.visitType !== 'all') {
      filtered = filtered.filter((app) => app.visitType === filters.visitType);
    }

    setFilteredAppointments(filtered);
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleCancel = async (appointmentId) => {
    try {
      await appointmentService.cancelAppointment(appointmentId);
      
      // Update state without refetch
      setAppointments((prev) =>
        prev.map((app) =>
          app._id === appointmentId ? { ...app, status: 'cancelled' } : app
        )
      );
    } catch (err) {
      alert(
        err.response?.data?.message || 'Failed to cancel appointment. Please try again.'
      );
    }
  };

  if (loading) {
    return (
      <>
        <NavBar />
        <LoadingSpinner message="Loading your appointments..." />
      </>
    );
  }

  return (
    <>
      <NavBar />
      <div className="my-appointments-page">
        <div className="my-appointments-container">
          <div className="page-header">
            <h1>My Appointments</h1>
            <p>View and manage your scheduled appointments</p>
          </div>

          {error && (
            <div className="error-state">
              <p>{error}</p>
              <button onClick={fetchAppointments} className="retry-btn">
                Retry
              </button>
            </div>
          )}

          {!error && appointments.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">📅</div>
              <h2>No Appointments Yet</h2>
              <p>You haven't booked any appointments. Book your first consultation now!</p>
              <a href="/book" className="book-now-btn">
                Book Appointment
              </a>
            </div>
          )}

          {!error && appointments.length > 0 && (
            <>
              <div className="filters-section">
                <div className="filter-group">
                  <label htmlFor="status">Filter by Status:</label>
                  <select
                    id="status"
                    name="status"
                    value={filters.status}
                    onChange={handleFilterChange}
                  >
                    <option value="all">All Status</option>
                    <option value="booked">Booked</option>
                    <option value="checked-in">Checked-In</option>
                    <option value="in-consultation">In-Consultation</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                <div className="filter-group">
                  <label htmlFor="visitType">Filter by Visit Type:</label>
                  <select
                    id="visitType"
                    name="visitType"
                    value={filters.visitType}
                    onChange={handleFilterChange}
                  >
                    <option value="all">All Types</option>
                    <option value="in-person">In-Person</option>
                    <option value="video">Video</option>
                  </select>
                </div>

                <div className="filter-results">
                  Showing {filteredAppointments.length} of {appointments.length} appointments
                </div>
              </div>

              {filteredAppointments.length === 0 ? (
                <div className="no-results">
                  <p>No appointments match the selected filters.</p>
                </div>
              ) : (
                <div className="appointments-list">
                  {filteredAppointments.map((appointment) => (
                    <AppointmentCard
                      key={appointment._id}
                      _id={appointment._id}
                      appointmentNo={appointment.appointmentNo}
                      doctorName={appointment.doctorName}
                      specialization={appointment.specialization}
                      date={appointment.date}
                      timeSlot={appointment.timeSlot}
                      visitType={appointment.visitType}
                      status={appointment.status}
                      fee={appointment.fee}
                      onCancel={handleCancel}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default MyAppointments;
