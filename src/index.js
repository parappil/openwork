// Main entry point for Doctor Appointment System
// This implements OpenWork's local-first, cloud-ready approach

const AppointmentSystem = require('./appointment-system');

// Initialize the appointment system
async function main() {
  console.log("Starting Doctor Appointment System...");
  
  // Create new instance of the system
  const appointmentSystem = new AppointmentSystem();
  
  // Initialize the system
  await appointmentSystem.init();
  
  console.log("Doctor Appointment System is ready!");
  console.log("Features:");
  console.log("- Book appointments with doctors");
  console.log("- Manage doctor availability");
  console.log("- Track patient appointments");
  console.log("- Cancel appointments");
  
  // Example usage
  console.log("\nExample usage:");
  
  // Add a doctor
  const doctor = appointmentSystem.addDoctor({
    name: "Dr. Smith",
    specialty: "Cardiologist"
  });
  console.log("Added doctor:", doctor.name);
  
  // Book an appointment (this would be more complex in a real system)
  console.log("System ready for booking appointments!");
}

// Run the main function
main().catch(console.error);
