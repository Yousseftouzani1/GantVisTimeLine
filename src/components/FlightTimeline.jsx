import { useEffect, useRef } from "react";
import { DataSet, Timeline } from "vis-timeline/standalone";
import "vis-timeline/styles/vis-timeline-graph2d.css";
import {
  aircraft,
  factFlightLeg
} from "../data/mockFlights";

import "../styles/timeline.css";

export default function FlightTimeline({ onSelectLeg }) {
  const containerRef = useRef(null);

  useEffect(() => {

    const groups = new DataSet(
      aircraft.map(ac => ({
        id: ac.aircraft_id,
        content: `${ac.REG} (${ac.ac_type})`
      }))
    );

    const items = new DataSet(
      factFlightLeg.map(leg => ({
        id: leg.leg_id,
        group: leg.aircraft_id,
        content: `
  <div class="flight-card">
    <span class="flight-code">${leg.flight_number}</span>
    <span class="route">${leg.departure_station_code} → ${leg.arrival_station_code}</span>
    <span class="time">
      ${new Date(leg.scheduled_departure_utc).toISOString().slice(11, 16)}
      -
      ${new Date(leg.scheduled_arrival_utc).toISOString().slice(11, 16)}
    </span>
    <span class="status ${leg.Status_flight.toLowerCase()}">
      ${leg.Status_flight}
    </span>
  </div>
`,
        title: `
  <div class="tooltip-card">
    <div class="tooltip-header">
      <span class="tooltip-flight">${leg.flight_number}</span>
      <span class="tooltip-status ${leg.Status_flight.toLowerCase()}">
        ${leg.Status_flight}
      </span>
    </div>

    <div class="tooltip-route">
      ${leg.departure_station_code} → ${leg.arrival_station_code}
    </div>

    <div class="tooltip-times">
      <div>
        <span class="label">Departure</span>
        <span>${new Date(leg.scheduled_departure_utc).toISOString().slice(11, 16)} UTC</span>
      </div>
      <div>
        <span class="label">Arrival</span>
        <span>${new Date(leg.scheduled_arrival_utc).toISOString().slice(11, 16)} UTC</span>
      </div>
    </div>

    <div class="tooltip-delay">
      Delay: ${leg.delay_departure_minutes} min
    </div>
  </div>
`,
        // title: `<div><strong>${leg.flight_number}</strong><br>${leg.departure_station_code} → ${leg.arrival_station_code}<br>Status: ${leg.Status_flight}</div>`,
        // title: `<div><strong>${leg.flight_number}</strong><br>${leg.departure_station_code} → ${leg.arrival_station_code}<br>Status: ${leg.Status_flight}<br>Delay: ${leg.delay_departure_minutes} min</div>`,
        start: leg.actual_departure_utc || leg.scheduled_departure_utc,
        end: leg.actual_arrival_utc || leg.scheduled_arrival_utc,
        className: leg.Status_flight.toLowerCase()
      }))
    );
    const options = {
      stack: true,
      orientation: "top",
      zoomable: true,
      autoResize: true,
      maxHeight: null,
      horizontalScroll: true,
      verticalScroll: true,
      height: "100%",
      editable: false,
      zoomMin: 1000 * 60 * 30,      // 30 minutes minimum zoom
      zoomMax: 1000 * 60 * 60 * 24,
      showCurrentTime: true
    };

    const timeline = new Timeline(
      containerRef.current,
      items,
      groups,
      options
    );

    // CLICK HANDLER (must be BEFORE return)
    timeline.on("select", function (properties) {
      const selectedId = properties.items[0];

      if (selectedId && onSelectLeg) {
        const selectedLeg = factFlightLeg.find(
          leg => leg.leg_id === selectedId
        );

        onSelectLeg(selectedLeg);
      }
    });

    return () => timeline.destroy();

  }, [onSelectLeg]);

  return <div ref={containerRef} style={{ height: "100%" }} />;
}