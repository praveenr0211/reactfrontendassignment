import React from 'react';

const ContactCard = ({ contact, openForm, deleteContact, viewContact }) => {
  return (
    <div className="contact-card">
      <h3>{contact.firstName} {contact.lastName}</h3>
      <p>✉️ {contact.email}</p>
      <p>📞 {contact.phone}</p>
      {contact.company && <p>🏢 {contact.company}</p>}
      <p className={`status status-${contact.status.toLowerCase()}`}>
        {contact.status}
      </p>
      <div className="actions">
        <button className="btn-edit" onClick={() => openForm(contact)}>Edit</button>
        <button className="btn-delete" onClick={() => deleteContact(contact.id)}>Delete</button>
        <button className="btn-view" onClick={() => viewContact(contact)}>View</button>
      </div>
    </div>
  );
};

export default ContactCard;
