import { DealershipSettings } from '../types';
import { initialSettings } from './initialData';

export interface Dealership extends DealershipSettings {
  id: string;
}

export const initialDealerships: Dealership[] = [
  {
    id: 'dealership-1',
    ...initialSettings,
    name: 'BookToDrive Central Showroom',
    city: 'Delhi NCR'
  },
  {
    id: 'dealership-2',
    ...initialSettings,
    name: 'BookToDrive West Pavilion',
    city: 'Mumbai'
  },
  {
    id: 'dealership-3',
    ...initialSettings,
    name: 'BookToDrive South Hub',
    city: 'Bengaluru'
  }
];

export const dealershipData = initialDealerships;
