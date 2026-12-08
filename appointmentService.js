import api from './api';

export const appointmentService = {
  async bookAppointment(appointmentData) {
    const response = await api.post('/api/v1/appointments', appointmentData);
    return response.data;
  },

  async getMyAppointments() {
    const response = await api.get('/api/v1/appointments/my');
    return response.data;
  },

  async cancelAppointment(appointmentId) {
    const response = await api.patch(`/api/v1/appointments/${appointmentId}/cancel`);
    return response.data;
  },

  async updateAppointmentStatus(appointmentId, status) {
    const response = await api.patch(`/api/v1/appointments/${appointmentId}/status`, { status });
    return response.data;
  },
};
