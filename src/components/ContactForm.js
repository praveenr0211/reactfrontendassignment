import React, { useState } from 'react';

const ContactForm = ({ addContact, editContact, contactToEdit }) => {
  const [contact, setContact] = useState(
    contactToEdit || {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      company: '',
      status: 'Active',
    }
  );

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let formErrors = {};
    if (!contact.firstName.trim()) formErrors.firstName = "First Name is required";
    if (!contact.lastName.trim()) formErrors.lastName = "Last Name is required";
    if (!contact.email) {
      formErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(contact.email)) {
      formErrors.email = "Email format is invalid";
    }
    if (!contact.phone) {
      formErrors.phone = "Phone Number is required";
    } else if (!/^\d{10,}$/.test(contact.phone.replace(/[-()\s]/g, ''))) {
      formErrors.phone = "Enter a valid phone number (at least 10 digits)";
    }
    
    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContact({ ...contact, [name]: value });
    // Clear error for field on change
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    if (contactToEdit) {
      editContact(contact);
    } else {
      addContact(contact);
    }
    
    setContact({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      company: '',
      status: 'Active',
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>{contactToEdit ? 'Edit Contact' : 'Add New Contact'}</h2>
      
      <div className="form-group">
        <label>First Name</label>
        <input
            type="text"
            name="firstName"
            value={contact.firstName}
            onChange={handleChange}
            placeholder="First Name"
            className={errors.firstName ? 'input-error' : ''}
        />
        {errors.firstName && <span className="error-text">{errors.firstName}</span>}
      </div>

      <div className="form-group">
        <label>Last Name</label>
        <input
            type="text"
            name="lastName"
            value={contact.lastName}
            onChange={handleChange}
            placeholder="Last Name"
            className={errors.lastName ? 'input-error' : ''}
        />
        {errors.lastName && <span className="error-text">{errors.lastName}</span>}
      </div>

      <div className="form-group">
        <label>Email</label>
        <input
            type="email"
            name="email"
            value={contact.email}
            onChange={handleChange}
            placeholder="Email"
            className={errors.email ? 'input-error' : ''}
        />
        {errors.email && <span className="error-text">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label>Phone Number</label>
        <input
            type="tel"
            name="phone"
            value={contact.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            className={errors.phone ? 'input-error' : ''}
        />
        {errors.phone && <span className="error-text">{errors.phone}</span>}
      </div>

      <div className="form-group">
        <label>Company</label>
        <input
            type="text"
            name="company"
            value={contact.company}
            onChange={handleChange}
            placeholder="Company Name"
        />
      </div>

      <div className="form-group">
        <label>Status</label>
        <select name="status" value={contact.status} onChange={handleChange}>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
        </select>
      </div>

      <button type="submit" className="submit-btn">{contactToEdit ? 'Update Contact' : 'Add Contact'}</button>
    </form>
  );
};

export default ContactForm;
