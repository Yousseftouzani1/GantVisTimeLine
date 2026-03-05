// ─── MOCK DATA ────────────────────────────────────────────────────────────────

export const LEGS = [
  { id: "L01", fn: "AT101", reg: "CN-RGX", subtype: "B737-800", service: "PAX", dep: "CMN", arr: "CDG", depUtc: "05:30", arrUtc: "09:45", depLocal: "06:30", arrLocal: "11:45", state: "Arrived", delay: 0, fuel: "OK", catering: "OK", cleaning: "OK", loadsheet: "Signed", date: "2026-02-26" },
  { id: "L02", fn: "AT204", reg: "CN-RNM", subtype: "B787-9", service: "PAX", dep: "LHR", arr: "CMN", depUtc: "06:00", arrUtc: "09:20", depLocal: "07:00", arrLocal: "10:20", state: "Arrived", delay: 0, fuel: "OK", catering: "OK", cleaning: "Done", loadsheet: "Signed", date: "2026-02-26" },
  { id: "L03", fn: "AT568", reg: "CN-ROB", subtype: "B787-8", service: "PAX", dep: "CMN", arr: "JFK", depUtc: "08:15", arrUtc: "17:30", depLocal: "09:15", arrLocal: "13:30", state: "Delayed", delay: 35, fuel: "WIP", catering: "OK", cleaning: "OK", loadsheet: "Pending", date: "2026-02-26" },
  { id: "L04", fn: "AT312", reg: "CN-RGA", subtype: "B737-700", service: "Charter", dep: "CMN", arr: "AGA", depUtc: "09:00", arrUtc: "10:05", depLocal: "10:00", arrLocal: "11:05", state: "Boarding", delay: 0, fuel: "OK", catering: "OK", cleaning: "OK", loadsheet: "Signed", date: "2026-02-26" },
  { id: "L05", fn: "AT771", reg: "CN-RNL", subtype: "B787-9", service: "PAX", dep: "CMN", arr: "DXB", depUtc: "10:45", arrUtc: "19:10", depLocal: "11:45", arrLocal: "23:10", state: "Scheduled", delay: 0, fuel: "Plan", catering: "Plan", cleaning: "Plan", loadsheet: "NS", date: "2026-02-26" },
  { id: "L06", fn: "AT099", reg: "CN-RGT", subtype: "ATR72-600", service: "Ferry", dep: "CMN", arr: "RBA", depUtc: "11:30", arrUtc: "12:00", depLocal: "12:30", arrLocal: "13:00", state: "Cancelled", delay: 50, fuel: "N/A", catering: "N/A", cleaning: "N/A", loadsheet: "N/A", date: "2026-02-26" },
  { id: "L07", fn: "AT047", reg: "CN-RPH", subtype: "B737-800", service: "Cargo", dep: "CMN", arr: "FCO", depUtc: "07:00", arrUtc: "10:30", depLocal: "08:00", arrLocal: "12:30", state: "Airborne", delay: 0, fuel: "OK", catering: "N/A", cleaning: "N/A", loadsheet: "Signed", date: "2026-02-26" },
  { id: "L08", fn: "MNT-01", reg: "CN-RGA", subtype: "B737-700", service: "Maintenance", dep: "CMN", arr: "TLS", depUtc: "12:30", arrUtc: "15:00", depLocal: "13:30", arrLocal: "17:00", state: "Scheduled", delay: 0, fuel: "N/A", catering: "N/A", cleaning: "N/A", loadsheet: "N/A", date: "2026-02-26" },
  { id: "L09", fn: "AT820", reg: "CN-RNM", subtype: "B787-9", service: "PAX", dep: "CMN", arr: "BEY", depUtc: "13:00", arrUtc: "16:45", depLocal: "14:00", arrLocal: "19:45", state: "Scheduled", delay: 0, fuel: "Plan", catering: "Plan", cleaning: "Plan", loadsheet: "NS", date: "2026-02-26" },
  { id: "L10", fn: "AT333", reg: "CN-RGX", subtype: "B737-800", service: "PAX", dep: "MAD", arr: "CMN", depUtc: "14:15", arrUtc: "16:00", depLocal: "15:15", arrLocal: "17:00", state: "Scheduled", delay: 0, fuel: "Plan", catering: "Plan", cleaning: "Plan", loadsheet: "NS", date: "2026-02-26" },
  { id: "L11", fn: "AT450", reg: "CN-ROB", subtype: "B787-8", service: "Charter", dep: "CMN", arr: "RAK", depUtc: "15:30", arrUtc: "16:15", depLocal: "16:30", arrLocal: "17:15", state: "Scheduled", delay: 0, fuel: "Plan", catering: "OK", cleaning: "Plan", loadsheet: "NS", date: "2026-02-26" },
  { id: "L12", fn: "CRG-22", reg: "CN-RPH", subtype: "B737-800", service: "Cargo", dep: "CMN", arr: "ACC", depUtc: "16:00", arrUtc: "19:30", depLocal: "17:00", arrLocal: "20:30", state: "Scheduled", delay: 0, fuel: "Plan", catering: "N/A", cleaning: "N/A", loadsheet: "NS", date: "2026-02-26" },
  { id: "L13", fn: "AT210", reg: "CN-RAM", subtype: "B737-800", service: "PAX", dep: "CMN", arr: "CDG", depUtc: "06:30", arrUtc: "10:45", depLocal: "07:30", arrLocal: "12:45", state: "Arrived", delay: 10, fuel: "OK", catering: "OK", cleaning: "OK", loadsheet: "Signed", date: "2026-02-26" },
  { id: "L14", fn: "AT711", reg: "CN-TNG", subtype: "A321", service: "PAX", dep: "CMN", arr: "MAD", depUtc: "07:45", arrUtc: "10:00", depLocal: "08:45", arrLocal: "11:00", state: "Airborne", delay: 0, fuel: "OK", catering: "OK", cleaning: "OK", loadsheet: "Signed", date: "2026-02-26" },
  { id: "L15", fn: "AT560", reg: "CN-MAR", subtype: "A320", service: "Charter", dep: "CMN", arr: "LIS", depUtc: "09:30", arrUtc: "11:30", depLocal: "10:30", arrLocal: "12:30", state: "Boarding", delay: 5, fuel: "OK", catering: "OK", cleaning: "OK", loadsheet: "Pending", date: "2026-02-26" },
  { id: "L16", fn: "AT900", reg: "CN-FES", subtype: "A320", service: "PAX", dep: "CMN", arr: "FRA", depUtc: "11:00", arrUtc: "14:30", depLocal: "12:00", arrLocal: "15:30", state: "Scheduled", delay: 0, fuel: "Plan", catering: "Plan", cleaning: "Plan", loadsheet: "NS", date: "2026-02-26" },
  { id: "L17", fn: "FRY-03", reg: "CN-RGT", subtype: "ATR72-600", service: "Ferry", dep: "RBA", arr: "CMN", depUtc: "14:00", arrUtc: "14:30", depLocal: "15:00", arrLocal: "15:30", state: "Scheduled", delay: 0, fuel: "N/A", catering: "N/A", cleaning: "N/A", loadsheet: "N/A", date: "2026-02-26" },
  { id: "L18", fn: "AT322", reg: "CN-RNL", subtype: "B787-9", service: "PAX", dep: "DXB", arr: "CMN", depUtc: "20:00", arrUtc: "22:30", depLocal: "00:00", arrLocal: "23:30", state: "Scheduled", delay: 0, fuel: "Plan", catering: "Plan", cleaning: "Plan", loadsheet: "NS", date: "2026-02-26" },
];

/** Unique registrations in order of first appearance */
export const REGS = [...new Set(LEGS.map(l => l.reg))];

/** Unique dates */
export const DATES = [...new Set(LEGS.map(l => l.date))].sort();

/** Fleet metadata */
export const FLEET = [
  { reg: "CN-RGX", subtype: "B737-800", seats: 189, operator: "RAM" },
  { reg: "CN-RNM", subtype: "B787-9", seats: 302, operator: "RAM" },
  { reg: "CN-ROB", subtype: "B787-8", seats: 292, operator: "RAM" },
  { reg: "CN-RGA", subtype: "B737-700", seats: 149, operator: "RAM" },
  { reg: "CN-RNL", subtype: "B787-9", seats: 302, operator: "RAM" },
  { reg: "CN-RGT", subtype: "ATR72-600", seats: 74, operator: "RAM" },
  { reg: "CN-RPH", subtype: "B737-800", seats: 189, operator: "RAM" },
  { reg: "CN-RAM", subtype: "B737-800", seats: 189, operator: "RAM" },
  { reg: "CN-TNG", subtype: "A321", seats: 210, operator: "RAM" },
  { reg: "CN-MAR", subtype: "A320", seats: 180, operator: "RAM" },
  { reg: "CN-FES", subtype: "A320", seats: 180, operator: "RAM" },
];