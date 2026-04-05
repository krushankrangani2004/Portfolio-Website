// assets/js/supabase.js

// ⚠️ REPLACE THESE WITH YOUR ACTUAL SUPABASE CREDENTIALS
const SUPABASE_URL = 'YOUR_SUPABASE_URL_HERE';
const SUPABASE_KEY = 'YOUR_SUPABASE_ANON_KEY_HERE';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Function to handle Admission Form Submission
async function submitAdmissionForm(event) {
    event.preventDefault();
    
    const formData = {
        student_name: document.getElementById('student_name').value,
        parent_name: document.getElementById('parent_name').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        grade: document.getElementById('grade').value,
        previous_school: document.getElementById('previous_school').value,
        address: document.getElementById('address').value,
        message: document.getElementById('message').value,
    };

    const btn = document.getElementById('submit-btn');
    const originalText = btn.innerText;
    btn.innerText = 'Submitting...';
    btn.disabled = true;

    const { data, error } = await supabaseClient
        .from('admissions')
        .insert([formData]);

    if (error) {
        alert('Error submitting application: ' + error.message);
        btn.innerText = originalText;
        btn.disabled = false;
    } else {
        alert('Application submitted successfully! We will contact you soon.');
        document.getElementById('admissionForm').reset();
        // Close modal logic here if using Alpine
        btn.innerText = originalText;
        btn.disabled = false;
    }
}

// Function to handle Contact Form Submission
async function submitContactForm(event) {
    event.preventDefault();
    
    const formData = {
        name: document.getElementById('contact_name').value,
        email: document.getElementById('contact_email').value,
        phone: document.getElementById('contact_phone').value,
        message: document.getElementById('contact_message').value,
    };

    const { data, error } = await supabaseClient
        .from('contacts')
        .insert([formData]);

    if (error) {
        alert('Error sending message.');
    } else {
        alert('Message sent successfully!');
        document.getElementById('contactForm').reset();
    }
}