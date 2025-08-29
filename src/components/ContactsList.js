import React from "react";

function ContactsList({ contacts }) {
  return (
    <div className="contacts">
      <h2>📒 Contacts</h2>
      <ul>
        {contacts.map((contact, idx) => (
          <li key={idx}>{contact}</li>
        ))}
      </ul>
    </div>
  );
}

export default ContactsList;
