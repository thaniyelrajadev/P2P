export const bookVehicleData = [
  {
    id: "BV-1001",
    dateOfBooking: "2026-07-10",
    transportName: "Sri Balaji Transports",
    vehicleType: "Open Truck",
    vNumber: "TN-38-AB-4521",
    customers: [
      { customer: "North Paper Co", inTime: "09:30", outTime: "11:00" },
      { customer: "City Print House", inTime: "11:15", outTime: "12:30" },
    ],
  },
  {
    id: "BV-1002",
    dateOfBooking: "2026-07-12",
    transportName: "VRL Logistics",
    vehicleType: "Container",
    vNumber: "KA-05-CD-9087",
    customers: [{ customer: "Global Papers", inTime: "14:00", outTime: "16:45" }],
  },
  {
    id: "BV-1003",
    dateOfBooking: "2026-07-15",
    transportName: "Sripathi Fleet",
    vehicleType: "Mini Truck",
    vNumber: "TN-45-XY-1123",
    customers: [
      { customer: "Astral Traders", inTime: "08:00", outTime: "09:20" },
      { customer: "Sripathi Boards", inTime: "09:30", outTime: "10:15" },
    ],
  },
];

export default bookVehicleData;