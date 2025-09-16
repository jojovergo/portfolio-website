import React from 'react';
import './Contact.css';
import mail_icon from '../../assets/mail_icon.svg';
import location_icon from '../../assets/location_icon.svg';
import call_icon from '../../assets/call_icon.svg';
import whatsapp_icon from '../../assets/whatsapp.png'; // Add a WhatsApp icon in your assets

const Contact = () => {
  return (
    <div id='contact' className='contact'>
      <div className='contact-title'>
        <h1>Get In Touch</h1>
      </div>

      <div className='contact-section'>
        <div className='contact-left'>
          <h2>Let's Talk</h2>
          <p>Have a project in mind or just want to connect? I’d love to hear from you.</p>

          <div className='contact-details'>
            <div className='contact-detail'>
              <img src={mail_icon} alt='Email' /> 
              <p>Joleenvergotine@gmail.com</p>
            </div>

            <div className='contact-detail'>
              <img src={call_icon} alt='Call' /> 
              <p>+27663931586</p>
            </div>

            <div className='contact-detail'>
              <img src={location_icon} alt='Location' /> 
              <p>Cape Town</p>
            </div>

            <div className='contact-detail'>
              <a 
                href='https://wa.me/27821234567' 
                target='_blank' 
                rel='noopener noreferrer'
                className='whatsapp-link'
              >
                <img src={whatsapp_icon} alt='WhatsApp' />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <form className='contact-right'>
          <label htmlFor='name'>Your Name</label>
          <input type='text' placeholder='Enter Your name' name='name'/>

          <label htmlFor='email'>Your Email</label>
          <input type='email' placeholder='Enter Your email' name='email'/>

          <label htmlFor='message'>Write Your Message Here</label>
          <textarea placeholder='Enter Your message' name='message'></textarea>

          <button type='submit' className='contact-submit'>Submit Now</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
