import { Offer } from '../models/offer';

export const OFFERS: Offer[] = [
  {
    code: 'OFR001',
    discountPercentage: 10,
    maxDistanceInKm: 200,
    minWeightInKg: 70,
    maxWeightInKg: 200,
  },
  {
    code: 'OFR002',
    discountPercentage: 7,
    minDistanceInKm: 50,
    maxDistanceInKm: 150,
    minWeightInKg: 100,
    maxWeightInKg: 250,
  },
  {
    code: 'OFR003',
    discountPercentage: 5,
    minDistanceInKm: 50,
    maxDistanceInKm: 250,
    minWeightInKg: 10,
    maxWeightInKg: 150,
  },
];