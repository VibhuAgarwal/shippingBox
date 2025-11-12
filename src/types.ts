export interface Box {
  id: string;
  receiverName: string;
  weight: number;
  boxColor: string;
  destinationCountry: string;
  shippingCost: number;
  createdAt: Date;
}

export interface Country {
  name: string;
  multiplier: number;
}

export const COUNTRIES: Country[] = [
  { name: 'Sweden', multiplier: 7.35 },
  { name: 'China', multiplier: 11.53 },
  { name: 'Brazil', multiplier: 15.63 },
  { name: 'Australia', multiplier: 50.09 },
];
