// Doctor Appointment System - OpenWork Implementation
// This file implements a basic doctor appointment system following OpenWork principles

class AppointmentSystem {
  constructor() {
    this.appointments = [];
    this.doctors = [];
    this.patients = [];
  }

  // Initialize the system
  async init() {
    console.log("Initializing Doctor Appointment System...");
    // This would connect to the OpenWork server or local storage
    await this.loadSystem();
    console.log("Doctor Appointment System initialized successfully");
  }

  // Load system data
  async loadSystem() {
    // In a real implementation, this would load from local storage or server
    console.log("Loading system data...");
  }

  // Add a doctor
  addDoctor(doctorInfo) {
    const doctor = {
      id: this.generateId(),
      name: doctorInfo.name,
      specialty: doctorInfo.specialty,
      availability: doctorInfo.availability || [],
      createdAt: new Date()
    };
    
    this.doctors.push(doctor);
    return doctor;
  }

  // Book an appointment
  bookAppointment(patientId, doctorId, dateTime) {
    const appointment = {
      id: this.generateId(),
      patientId: patientId,
      doctorId: doctorId,
      dateTime: new Date(dateTime),
      status: 'scheduled',
      createdAt: new Date()
    };
    
    this.appointments.push(appointment);
    return appointment;
  }

  // Get appointments for a specific doctor
  getAppointmentsForDoctor(doctorId) {
    return this.appointments.filter(app => app.doctorId === doctorId);
  }

  // Get appointments for a specific patient
  getAppointmentsForPatient(patientId) {
    return this.appointments.filter(app => app.patientId === patientId);
  }

  // Cancel an appointment
  cancelAppointment(appointmentId) {
    const index = this.appointments.findIndex(app => app.id === appointmentId);
    if (index !== -1) {
      this.appointments[index].status = 'cancelled';
      return true;
    }
    return false;
  }

  // Generate a unique ID
  generateId() {
    return Math.random().toString(36).substr(2, 9);
  }

  // Save system data (would connect to OpenWork server)
  async saveSystem() {
    console.log("Saving system data...");
    // In a real implementation, this would save to local storage or server
  }
}

// Export the system for use in OpenWork
module.exports = AppointmentSystem;
