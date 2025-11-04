import React, { useState } from 'react';

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent (local demo). In backend step we will wire this to your server.');
    setName('');
    setEmail('');
    setMsg('');
  };

  return (
    <section id="contact" className="section" style={{ paddingTop: 60 }}>
      <div className="overlay" style={{ textAlign: 'center' }}>
        <h2>Get in Touch</h2>
        <p>You can reach me anytime via email or phone below.</p>

        {/* Contact Info */}
        <div className="contact-info" style={{ marginTop: 20 }}>
          <p>
            📧 Email:{" "}
            <a
              href="mailto:menariaarpit2@gmail.com"
              style={{ color: '#007bff', textDecoration: 'none' }}
            >
              menariaarpit2@gmail.com
            </a>
          </p>
          <p>
            📞 Phone:{" "}
            <a
              href="tel:+916377536559"
              style={{ color: '#007bff', textDecoration: 'none' }}
            >
              +91 63775 36559
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
