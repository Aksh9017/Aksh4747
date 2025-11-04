
export enum TransportType {
  Flight = 'Flight',
  Bus = 'Bus',
  Train = 'Train',
}

export interface SearchQuery {
  type: TransportType;
  from: string;
  to: string;
  date: string;
}

export interface TravelDeal {
  provider: string;
  price: number;
  duration: string;
  details: string;
  bookingUrl: string;
}
