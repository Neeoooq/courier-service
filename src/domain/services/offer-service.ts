import { Package } from '../models/package';
import { Offer } from '../models/offer';
import { OFFERS } from '../data/offers';

export class OfferService {
  getOfferByCode(offerCode: string): Offer | undefined {
    if (!offerCode || offerCode === 'NA') {
      return undefined;
    }

    return OFFERS.find((offer) => offer.code === offerCode);
  }

  isOfferApplicable(offer: Offer, pkg: Package): boolean {
    const meetsMinDistance =
      offer.minDistanceInKm === undefined || pkg.distanceInKm >= offer.minDistanceInKm;

    const meetsMaxDistance =
      offer.code === 'OFR001'
        ? pkg.distanceInKm < (offer.maxDistanceInKm ?? Infinity)
        : offer.maxDistanceInKm === undefined || pkg.distanceInKm <= offer.maxDistanceInKm;

    const meetsMinWeight =
      offer.minWeightInKg === undefined || pkg.weightInKg >= offer.minWeightInKg;

    const meetsMaxWeight =
      offer.maxWeightInKg === undefined || pkg.weightInKg <= offer.maxWeightInKg;

    return meetsMinDistance && meetsMaxDistance && meetsMinWeight && meetsMaxWeight;
  }

  calculateDiscount(baseCost: number, pkg: Package): number {
    const offer = this.getOfferByCode(pkg.offerCode);

    if (!offer) {
      return 0;
    }

    if (!this.isOfferApplicable(offer, pkg)) {
      return 0;
    }

    return (baseCost * offer.discountPercentage) / 100;
  }
}