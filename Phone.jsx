import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faEnvelope, faStreetView } from '@fortawesome/free-solid-svg-icons';
import './Phone.css'
function Phone() {
  return (
    <div className="contact-container">
      <div className="contact-item">
        <FontAwesomeIcon icon={faPhone} />
        <h2>Phone</h2>
        <h3>9080642004</h3>
      </div>

      <div className="contact-item">
        <FontAwesomeIcon icon={faEnvelope} />
        <h2>Email</h2>
        <h3>vkannan202@gmail.com</h3>
      </div>

      <div className="contact-item">
        <FontAwesomeIcon icon={faStreetView} />
        <h2>Location</h2>
        <h3>Kadayanallur</h3>
      </div>
    </div>
  );
}

export default Phone;
