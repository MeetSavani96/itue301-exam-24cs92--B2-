import { useState } from 'react';
import StatusBadge from './StatusBadge';
import './AppointmentCard.css';

const AppointmentCard = ({
  appointmentNo,
  doctorName,
  specialization,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel,
  _id,
  patientName,
}) => {
  const [cancelling, setCancelling] = useState(false);

  const formatDate = (dateString) => {
    const d = new Date(dateString);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const handleCancel = async () => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      setCancelling(true);
      try {
        await onCancel(_id);
      } finally {
        setCancelling(false);
      }
    }
  };

  return (
    <div className="appointment-card">
      <div className="appointment-card-header">
        <span className="appointment-no">#{appointmentNo}</span>
        <StatusBadge status={status} />
      </div>

      <div className="appointment-card-body">
        <div className="appointment-detail">
          <span className="detail-label">Doctor</span>
          <span className="detail-value doctor-name">
            {doctorName}
            {visitType === 'video' && <span className="video-label">VIDEO</span>}
          </span>
        </div>

        {specialization && (
          <div className="appointment-detail">
            <span className="detail-label">Specialization</span>
            <span className="detail-value">{specialization}</span>
          </div>
        )}

        {patientName && (
          <div className="appointment-detail">
            <span className="detail-label">Patient</span>
            <span className="detail-value">{patientName}</span>
          </div>
        )}

        <div className="appointment-detail">
          <span className="detail-label">Date</span>
          <span className="detail-value">{formatDate(date)}</span>
        </div>

        <div className="appointment-detail">
          <span className="detail-label">Time</span>
          <span className="detail-value">{timeSlot}</span>
        </div>

        <div className="appointment-detail">
          <span className="detail-label">Visit Type</span>
          <span className="detail-value" style={{ textTransform: 'capitalize' }}>
            {visitType}
          </span>
        </div>

        <div className="appointment-detail">
          <span className="detail-label">Fee</span>
          <span className="detail-value">₹{fee}</span>
        </div>
      </div>

      {status === 'booked' && onCancel && (
        <div className="appointment-card-footer">
          <button
            className="cancel-btn"
            onClick={handleCancel}
            disabled={cancelling}
          >
            {cancelling ? 'Cancelling...' : 'Cancel Appointment'}
          </button>
        </div>
      )}
    </div>
  );
};

export default AppointmentCard;
