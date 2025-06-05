export interface Flight {
  id: string;
  departureAirport: string;
  arrivalAirport: string;
  departureDate: string;
  arrivalDate: string;
  adultPrice: number;
  childPrice: number;
  availableSeats: number;
  airplaneId: string;
}
