import api from './api';

export const doctorService = {
  async getAllDoctors() {
    const response = await api.get('/api/v1/doctors');
    return response.data;
  },

  async updateDoctor(doctorId, updates) {
    const response = await api.patch(`/api/v1/doctors/${doctorId}`, updates);
    return response.data;
  },
};
