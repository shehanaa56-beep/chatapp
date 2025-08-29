import React from "react";

function Notifications({ notifications }) {
  return (
    <div className="notifications">
      <h2>🔔 Notifications</h2>
      <ul>
        {notifications.map((note, idx) => (
          <li key={idx}>{note}</li>
        ))}
      </ul>
    </div>
  );
}

export default Notifications;
