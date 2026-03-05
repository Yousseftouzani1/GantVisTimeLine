export default function FlightModal({ leg, onClose }) {
  const utcDep = new Date(leg.scheduled_departure_utc);
  const utcArr = new Date(leg.scheduled_arrival_utc);

  const formatUTC = (date) =>
    date.toISOString().slice(11, 16) + " UTC";

  const formatLocal = (date) =>
    date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h1>{leg.flight_number}</h1>
            <div className="route">
              {leg.departure_station_code} → {leg.arrival_station_code}
            </div>
          </div>

          <div className={`status-badge ${leg.Status_flight.toLowerCase()}`}>
            {leg.Status_flight}
          </div>
        </div>

        <div className="modal-section">

          <div className="time-block">
            <div>
              <span className="label">Departure</span>
              <span className="time-utc">{formatUTC(utcDep)}</span>
              <span className="time-local">{formatLocal(utcDep)} Local</span>
            </div>

            <div>
              <span className="label">Arrival</span>
              <span className="time-utc">{formatUTC(utcArr)}</span>
              <span className="time-local">{formatLocal(utcArr)} Local</span>
            </div>
          </div>

          <div className="data-grid">
            <div>
              <span className="label">Delay</span>
              <span>{leg.delay_departure_minutes} min</span>
            </div>

            <div>
              <span className="label">Aircraft ID</span>
              <span>{leg.aircraft_id}</span>
            </div>
          </div>

        </div>

        <button className="close-btn" onClick={onClose}>
          Close
        </button>

      </div>
    </div>
  );
}