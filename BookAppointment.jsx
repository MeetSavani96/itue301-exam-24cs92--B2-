import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { doctorService } from '../services/doctorService';
import { appointmentService } from '../services/appointmentService';
import LoadingSpinner from '../components/LoadingSpinner';
import NavBar from '../components/NavBar';
import './BookAppointment.css';

const TIME_SLOTS = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30',
];

const BookAppointment = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    doctorId: '',
    date: '',
    timeSlot: '',
    visitType: 'in-person',
  });

  const navigate = useNavigate();

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const response = await doctorService.getAllDoctors();
      setDoctors(response.data || []);
    } catch (err) {
      setError('Failed to load doctors. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  };

  const selectedDoctor = doctors.find((d) => d._id === formData.doctorId);

  // Calculate fee during render (not in state)
  const calculateFee = () => {
    if (!selectedDoctor) return 0;
    if (formData.visitType === 'video') {
      return Math.round(selectedDoctor.consultationFee * 0.8);
    }
    return selectedDoctor.consultationFee;
  };

  const payableFee = calculateFee();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const getTodayDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (!formData.doctorId) {
      setError('Please select a doctor');
      return;
    }

    if (!selectedDoctor.isAvailable) {
      setError('Selected doctor is not accepting appointments');
      return;
    }

    if (!formData.date) {
      setError('Please select a date');
      return;
    }

    if (formData.date < getTodayDate()) {
      setError('Cannot book appointments in the past');
      return;
    }

    if (!formData.timeSlot) {
      setError('Please select a time slot');
      return;
    }

    setSubmitting(true);

    try {
      const response = await appointmentService.bookAppointment(formData);
      const appointmentNo = response.data?.appointmentNo || 'N/A';
      setSuccess(`Appointment booked successfully! Appointment No: ${appointmentNo}`);

      // Reset form
      setFormData({
        doctorId: '',
        date: '',
        timeSlot: '',
        visitType: 'in-person',
      });

      setTimeout(() => {
        navigate('/my-appointments');
      }, 2500);
    } catch (err) {
      if (err.response?.status === 409) {
        setError(
          err.response.data?.message ||
          'This time slot is already booked. Please choose another.'
        );
      } else {
        setError(
          err.response?.data?.message ||
          'Failed to book appointment. Please try again.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <>
        <NavBar />
        <LoadingSpinner message="Loading doctors..." />
      </>
    );
  }

  return (
    <>
      <NavBar />
      <div className="book-appointment-page">
        <div className="book-appointment-container">
          <div className="page-header">
            <h1>Book an Appointment</h1>
            <p>Schedule your consultation with our expert doctors</p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit} className="booking-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="doctorId">Select Doctor *</label>
                <select
                  id="doctorId"
                  name="doctorId"
                  value={formData.doctorId}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Choose a doctor --</option>
                  {doctors.map((doctor) => (
                    <option key={doctor._id} value={doctor._id}>
                      {doctor.name} - {doctor.specialization} (₹
                      {doctor.consultationFee})
                      {!doctor.isAvailable ? ' - Unavailable' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {selectedDoctor && (
              <div className="doctor-info-card">
                <h3>Selected Doctor</h3>
                <div className="doctor-details">
                  <div>
                    <strong>Name:</strong> {selectedDoctor.name}
                  </div>
                  <div>
                    <strong>Specialization:</strong> {selectedDoctor.specialization}
                  </div>
                  <div>
                    <strong>Consultation Fee:</strong> ₹{selectedDoctor.consultationFee}
                  </div>
                  <div>
                    <strong>Status:</strong>{' '}
                    <span
                      className={
                        selectedDoctor.isAvailable
                          ? 'status-available'
                          : 'status-unavailable'
                      }
                    >
                      {selectedDoctor.isAvailable ? 'Available' : 'Unavailable'}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Appointment Date *</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={getTodayDate()}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="timeSlot">Time Slot *</label>
                <select
                  id="timeSlot"
                  name="timeSlot"
                  value={formData.timeSlot}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Select time --</option>
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="visitType">Visit Type *</label>
                <select
                  id="visitType"
                  name="visitType"
                  value={formData.visitType}
                  onChange={handleChange}
                  required
                >
                  <option value="in-person">In-Person</option>
                  <option value="video">Video Consultation</option>
                </select>
              </div>
            </div>

            {selectedDoctor && (
              <div className="fee-summary">
                <h3>Fee Summary</h3>
                <div className="fee-details">
                  <div className="fee-row">
                    <span>Consultation Fee:</span>
                    <span>₹{selectedDoctor.consultationFee}</span>
                  </div>
                  {formData.visitType === 'video' && (
                    <div className="fee-row discount">
                      <span>Video Discount (20%):</span>
                      <span>-₹{selectedDoctor.consultationFee - payableFee}</span>
                    </div>
                  )}
                  <div className="fee-row total">
                    <span>Total Payable:</span>
                    <span>₹{payableFee}</span>
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="submit-btn"
              disabled={submitting || !selectedDoctor?.isAvailable}
            >
              {submitting ? 'Booking...' : 'Book Appointment'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default BookAppointment;
