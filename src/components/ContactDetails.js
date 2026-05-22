import React from 'react';

const ContactDetails = ({ contact, closeModal }) => {
  return (
    <div className="modal">
      <div className="modal-content">
        <span className="close" onClick={closeModal}>&times;</span>
        <h2>{contact.firstName} {contact.lastName}</h2>
        {contact.company && <p className="company-subtitle">{contact.company}</p>}
        
        <div className="details-grid">
            <span className="label">Email:</span>
            <span className="value">{contact.email}</span>
            
            <span className="label">Phone:</span>
            <span className="value">{contact.phone}</span>
            
            <span className="label">Status:</span>
            <span className={`value status-${contact.status.toLowerCase()}`}>{contact.status}</span>
            
            <span className="label">Created:</span>
            <span className="value">{contact.createdAt}</span>
        </div>
      </div>
    </div>
  );
};

export default ContactDetails;
