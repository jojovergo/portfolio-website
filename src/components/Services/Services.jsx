import React, { useState } from 'react';
import './Services.css';
import Services_Data from "../../assets/services_data";
import arrow_icon from '../../assets/arrow_icon.svg';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <div id='services' className='services'>
      <div className='services-title'>
        <h1>My Services</h1>
      </div>

      <div className='services-container'>
        {Services_Data.map((service, index) => (
          <div key={index} className='services-format'>
            <h3>{service.s_no}</h3>
            <h2>{service.s_name}</h2>
            <p>{service.s_desc}</p>

            <div className='services-readmore'>
              <p 
                onClick={() => setSelectedService(service)}
                style={{ cursor: 'pointer' }}
              >
                Read More
              </p>
              <img src={arrow_icon} alt='' />
            </div>
          </div>
        ))}
      </div>

      {/* Modal for more explanation */}
      {selectedService && (
        <div className="modal-overlay" onClick={() => setSelectedService(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>{selectedService.s_name}</h2>
            <p>{selectedService.s_more}</p>
            <button onClick={() => setSelectedService(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;
