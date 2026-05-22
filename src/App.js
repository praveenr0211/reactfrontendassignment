import React, { useState, useEffect } from 'react';
import './App.css';
import ContactForm from './components/ContactForm';
import ContactDetails from './components/ContactDetails';
import SearchBar from './components/SearchBar';
import Filter from './components/Filter';
import { contacts as initialContacts } from './data/contacts';
import ContactCard from './components/ContactCard';

function App() {
  const [contacts, setContacts] = useState(() => {
    const storedContacts = localStorage.getItem('contacts');
    return storedContacts ? JSON.parse(storedContacts) : initialContacts;
  });
  const [filteredContacts, setFilteredContacts] = useState(contacts);
  const [selectedContact, setSelectedContact] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [contactToEdit, setContactToEdit] = useState(null);

  useEffect(() => {
    localStorage.setItem('contacts', JSON.stringify(contacts));
    setFilteredContacts(contacts);
  }, [contacts]);

  const handleSearch = (searchTerm) => {
    const filtered = contacts.filter(
      (contact) =>
        contact.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredContacts(filtered);
  };

  const handleFilter = (status) => {
    if (status === 'All') {
      setFilteredContacts(contacts);
    } else {
      const filtered = contacts.filter((contact) => contact.status === status);
      setFilteredContacts(filtered);
    }
  };

  const addContact = (contact) => {
    const newContact = {
      ...contact,
      id: Date.now(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setContacts([...contacts, newContact]);
    setIsFormOpen(false);
  };

  const editContact = (updatedContact) => {
    setContacts(
      contacts.map((contact) =>
        contact.id === updatedContact.id ? updatedContact : contact
      )
    );
    setContactToEdit(null);
    setIsFormOpen(false);
  };

  const deleteContact = (id) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      setContacts(contacts.filter((contact) => contact.id !== id));
    }
  };

  const viewContact = (contact) => {
    setSelectedContact(contact);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedContact(null);
  };

  const openForm = (contact = null) => {
    setContactToEdit(contact);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setContactToEdit(null);
  };



  return (
    <div className="App">
      <h1>Contact Management</h1>
      <div className="controls">
        <SearchBar handleSearch={handleSearch} />
        <Filter handleFilter={handleFilter} />
        <button onClick={() => openForm()}>Add New Contact</button>
      </div>

      {isFormOpen && (
        <div className="modal">
          <div className="modal-content">
            <span className="close" onClick={closeForm}>&times;</span>
            <ContactForm
              addContact={addContact}
              editContact={editContact}
              contactToEdit={contactToEdit}
            />
          </div>
        </div>
      )}

      {filteredContacts.length > 0 ? (
        <div className="contact-list">
          {filteredContacts.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              openForm={openForm}
              deleteContact={deleteContact}
              viewContact={viewContact}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No contacts found.</p>
        </div>
      )}

      {isModalOpen && selectedContact && (
        <ContactDetails contact={selectedContact} closeModal={closeModal} />
      )}
    </div>
  );
}

export default App;
