// Mobile menu toggle
document.querySelector('.mobile-menu-button').addEventListener('click', function() {
    document.querySelector('.mobile-menu').classList.toggle('hidden');
});

// FAQ toggle
document.querySelectorAll('.faq-btn').forEach(button => {
    button.addEventListener('click', () => {
        const content = button.nextElementSibling;
        const icon = button.querySelector('i');
        
        // Toggle content
        content.classList.toggle('hidden');
        
        // Toggle icon
        if (content.classList.contains('hidden')) {
            icon.classList.replace('fa-minus', 'fa-plus');
        } else {
            icon.classList.replace('fa-plus', 'fa-minus');
        }
    });
});

// Appointment Form Submission
document.getElementById('appointmentForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Collect form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value;

    // <-- Updated URL to Render backend -->
    fetch('https://doctor-backend.onrender.com/appointments', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, phone, service, message })
    })
    .then(res => res.json())
    .then(data => {
        alert(`Thank you, ${name}! Your appointment has been submitted. We'll contact you soon.`);
        document.getElementById('appointmentForm').reset();
    })
    .catch(err => {
        console.error('Error submitting appointment:', err);
        alert('Oops! Something went wrong. Please try again later.');
    });
});

// Get Directions Button
document.getElementById('getDirections').addEventListener('click', function(e) {
    e.preventDefault();
    window.open('https://maps.google.com?q=Jain+Bhuvan,+60+Feet+Rd,+Devchand+Nagar,+Sripal+Nagar,+Bhayandar+West,+Thane,+Mira+Bhayandar,+Maharashtra+401101', '_blank');
});
