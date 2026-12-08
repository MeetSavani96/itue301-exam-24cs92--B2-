import { useState, useEffect } from 'react';
import { appointmentService } from '../services/appointmentService';
import AppointmentCard from '../components/AppointmentCard';
import LoadingSpinner from '../components/LoadingSpinner';
import NavBar from '../components/NavBar';
import './DoctorPanel.css';

const DoctorPanel = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState({});

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await appointmentService.getMyAppointments();
      setAppointments(response.data || []);
    } catch (err) {
      setError('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (appointmentId, newStatus) => {
    setUpdating({ ...updating, [appointmentId]: true });
    try {
      await appointmentService.updateAppointmentStatus(appointmentId, newStatus);
      setAppointments((prev) =>
        prev.map((app) =>
          app._id === appointmentId ? { ...app, status: newStatus } : app
        )
      );
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    } finally {
      setUpdating({ ...updating, [appointmentId]: false });
    }
  };

  const getNextStatus = (currentStatus) => {
    const flow = ['booked', 'checked-in', 'in-consultation', 'completed'];
    const index = flow.indexOf(currentStatus);
    return index >= 0 && index < flow.length - 1 ? flow[index + 1] : null;
  };

  if (loading) {
    return (
      <>
        <NavBar />
        <LoadingSpinner message="Loading doctor panel..." />
      </>
    );
  }

  return (
    <>
      <NavBar />
      <div className="doctor-panel-page">
        <div className="doctor-panel-container">
          <div className="page-header">
            <h1>🩺 Doctor Panel</h1>
            <p>Manage your patient appointments</p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          {appointments.length === 0 ? (
            <div className="empty-state">
              <p>No appointments assigned to you yet.</p>
            </div>
          ) : (
            <div className="appointments-list">
              {appointments.map((appointment) => {
                const nextStatus = getNextStatus(appointment.status);
                return (
                  <div key={appointment._id} className="doctor-appointment-card">
                    <AppointmentCard
                      _id={appointment._id}
                      appointmentNo={appointment.appointmentNo}
                      patientName={appointment.patientName}
                      doctorName={appointment.doctorName}
                      specialization={appointment.specialization}
                      date={appointment.date}
                      timeSlot={appointment.timeSlot}
                      visitType={appointment.visitType}
                      status={appointment.status}
                      fee={appointment.fee}
                    />
                    {nextStatus && appointment.status !== 'cancelled' && (
                      <div className="status-actions">
                        <button
                          onClick={() => handleStatusUpdate(appointment._id, nextStatus)}
                          disabled={updating[appointment._id]}
                          className="status-update-btn"
                        >
                          {updating[appointment._id]
                            ? 'Updating...'
                            : `Mark as ${nextStatus}`}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default DoctorPanel;
