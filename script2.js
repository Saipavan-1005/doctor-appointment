// Mobile Navigation toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    if (navMenu) navMenu.classList.toggle('active');
  });
}

// Smooth scrolling for in-page navigation
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        if (navMenu?.classList.contains('active')) {
          navMenu.classList.remove('active');
          hamburger.classList.remove('active');
        }
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});

// Doctor data object (example with some doctors)
const doctorData = {
  cardiology: [
    { name: 'Dr. Sarah Johnson', specialty: 'Cardiologist' },
    { name: 'Dr. Robert Kim', specialty: 'Cardiac Surgeon' },
    { name: 'Dr. Maria Santos', specialty: 'Interventional Cardiologist' }
  ],
  neurology: [
    { name: 'Dr. Michael Chen', specialty: 'Neurologist' },
    { name: 'Dr. Lisa Wang', specialty: 'Neurosurgeon' },
    { name: 'Dr. James Miller', specialty: 'Pediatric Neurologist' }
  ],
  // Add other departments similarly
};

// Open booking modal with optional department and doctor prefill
function openBookingModal(department, doctor) {
  const modal = document.getElementById('bookingModal');
  if (!modal) return;
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';

  // Set minimum date to today
  const today = new Date().toISOString().split('T')[0];
  const dateInput = document.getElementById('appointmentDate');
  if (dateInput) dateInput.min = today;

  if (department) {
    const departmentSelect = document.getElementById('department');
    if (departmentSelect) {
      departmentSelect.value = department;
      updateDoctors();
    }
  }
  if (doctor) {
    setTimeout(() => {
      const doctorSelect = document.getElementById('doctor');
      if (doctorSelect) doctorSelect.value = doctor;
    }, 100);
  }
}

// Close booking modal and reset form
function closeBookingModal() {
  const modal = document.getElementById('bookingModal');
  if (!modal) return;
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
  resetBookingForm();
}

// Reset booking form
function resetBookingForm() {
  const form = document.getElementById('bookingForm');
  if (form) form.reset();
  const doctorSelect = document.getElementById('doctor');
  if (doctorSelect) doctorSelect.innerHTML = '<option value="">Select Doctor</option>';
}

// Update doctors dropdown based on selected department
function updateDoctors() {
  const departmentSelect = document.getElementById('department');
  const doctorSelect = document.getElementById('doctor');
  if (!departmentSelect || !doctorSelect) return;

  doctorSelect.innerHTML = '<option value="">Select Doctor</option>';
  const selectedDepartment = departmentSelect.value;

  if (selectedDepartment && doctorData[selectedDepartment]) {
    doctorData[selectedDepartment].forEach(doc => {
      const option = document.createElement('option');
      option.value = doc.name;
      option.textContent = `${doc.name} - ${doc.specialty}`;
      doctorSelect.appendChild(option);
    });
  }
}

// Open success modal with appointment details
function openSuccessModal(appointmentData) {
  const modal = document.getElementById('successModal');
  const detailsDiv = document.getElementById('appointmentDetails');
  if (!modal || !detailsDiv) return;

  // Format date and time
  const date = new Date(appointmentData.date).toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  let time = appointmentData.time;
  // Optional: format time if needed

  detailsDiv.innerHTML = `
    <h3>Appointment Details</h3>
    <p><strong>Patient:</strong> ${appointmentData.name}</p>
    <p><strong>Department:</strong> ${appointmentData.department.charAt(0).toUpperCase() + appointmentData.department.slice(1)}</p>
    <p><strong>Doctor:</strong> ${appointmentData.doctor}</p>
    <p><strong>Date:</strong> ${date}</p>
    <p><strong>Time:</strong> ${time}</p>
    <p><strong>Contact:</strong> ${appointmentData.phone}</p>
  `;
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

// Close success modal
function closeSuccessModal() {
  const modal = document.getElementById('successModal');
  if (!modal) return;
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Form submission handling with validation and simulated booking
document.addEventListener('DOMContentLoaded', () => {
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Get form values
      const name = (document.getElementById('patientName')?.value || '').trim();
      const email = (document.getElementById('patientEmail')?.value || '').trim();
      const phone = (document.getElementById('patientPhone')?.value || '').trim();
      const age = document.getElementById('patientAge')?.value;
      const department = document.getElementById('department')?.value;
      const doctor = document.getElementById('doctor')?.value;
      const date = document.getElementById('appointmentDate')?.value;
      const time = document.getElementById('appointmentTime')?.value;
      const symptoms = (document.getElementById('symptoms')?.value || '').trim();

      const requiredFields = [name, email, phone, age, department, doctor, date, time];
      const missingFields = requiredFields.filter(field => !field);
      if (missingFields.length > 0) {
        alert('Please fill in all required fields.');
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }

      // Phone validation (basic numeric length)
      const phoneRegex = /^\d{10}$/;
      if (!phoneRegex.test(phone)) {
        alert('Please enter a valid 10-digit phone number.');
        return;
      }

      // Date validation - cannot be past date
      const selectedDate = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        alert('Please select a future date for the appointment.');
        return;
      }

      // Simulate booking process
      simulateBookingProcess({
        name, email, phone, age, department, doctor, date, time, symptoms
      });
    });
  }

  // Department change event for doctor update
  const departmentSelect = document.getElementById('department');
  if (departmentSelect) {
    departmentSelect.addEventListener('change', updateDoctors);
  }
});

// Simulate booking with loading state
function simulateBookingProcess(data) {
  const submitBtn = document.querySelector('#bookingForm button[type="submit"]');
  if (!submitBtn) return;

  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Booking...';
  submitBtn.disabled = true;

  setTimeout(() => {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;

    closeBookingModal();
    openSuccessModal(data);

    // Store appointment demo in localStorage
    const appointments = JSON.parse(localStorage.getItem('appointments')) || [];
    appointments.push({
      ...data,
      id: Date.now(),
      status: 'confirmed',
      bookingTime: new Date().toISOString()
    });
    localStorage.setItem('appointments', JSON.stringify(appointments));

    console.log('Appointment booked:', data);
  }, 2000);
}

// Close modals on clicking outside of them
window.addEventListener('click', (e) => {
  const bookingModal = document.getElementById('bookingModal');
  const successModal = document.getElementById('successModal');

  if (e.target === bookingModal) closeBookingModal();
  if (e.target === successModal) closeSuccessModal();
});
// Open booking modal function as provided before
function openBookingModal(department, doctor) {
  const modal = document.getElementById('bookingModal');
  if (!modal) return;
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';

  if (department) {
    const departmentSelect = document.getElementById('department');
    if (departmentSelect) {
      departmentSelect.value = department;
      updateDoctors();
    }
  }
  if (doctor) {
    setTimeout(() => {
      const doctorSelect = document.getElementById('doctor');
      if (doctorSelect) doctorSelect.value = doctor;
    }, 100);
  }
}

// Google Maps initialization function
function initMap() {
  const hospitalLocation = { lat: 40.712776, lng: -74.005974 };
  const map = new google.maps.Map(document.getElementById("map"), {
    zoom: 15,
    center: hospitalLocation,
  });

  new google.maps.Marker({
    position: hospitalLocation,
    map,
    title: "MediCare Hospital",
  });
}
