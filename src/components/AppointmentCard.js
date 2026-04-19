import React from "react";

function AppointmentCard({ data, onDelete, onAccept }) {
  return (
    <div className="appointment-card">

      <div className="card-left">
        <h5>{data.doctor}</h5>
        <p>{data.type}</p>
        <p>{data.date}</p>
      </div>

      <div className="card-right">
        <span
          className={
            data.status === "Pending"
              ? "badge pending"
              : "badge done"
          }
        >
          {data.status}
        </span>

        {/* ✅ Admin Accept Button */}
        {onAccept && data.status === "Pending" && (
          <button
            className="btn btn-success btn-sm mt-2"
            onClick={() => onAccept(data.id)}
          >
            Accept
          </button>
        )}

        {/* ❌ Delete Button */}
        {onDelete && (
          <button
            className="btn btn-danger btn-sm mt-2"
            onClick={() => onDelete(data.id)}
          >
            Cancel
          </button>
        )}
      </div>

    </div>
  );
}

export default AppointmentCard;