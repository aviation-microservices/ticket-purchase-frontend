import {Flight} from './flight';

export interface GetFlightsResponse {
  currentPage: number,
  maxPage: number,
  flights: Flight[]
}
