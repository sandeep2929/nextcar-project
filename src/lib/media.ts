/**
 * Photography lifted from the Figma frames. Kept here (rather than inline in
 * components) for the same reason as `content.ts`: swapping an asset should be
 * a one-line change, and every consumer gets the intrinsic size for free so
 * `next/image` can reserve the right box and avoid layout shift.
 */

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/** Hero circle — the spotlit car on the home and performance frames. */
export const HERO_PHOTO: Photo = {
  src: "/images/hero-car.png",
  alt: "NEXTCAR performance coupé under a studio spotlight",
  width: 458,
  height: 458,
};

/** Small circular thumbnail that rides the ownership timeline. */
export const JOURNEY_PHOTO: Photo = {
  src: "/images/delivery-car.png",
  alt: "",
  width: 286,
  height: 286,
};

/** Delivery frame: the branded transporter and the car being handed over. */
export const DELIVERY_TRUCK: Photo = {
  src: "/images/delivery-truck.png",
  alt: "NEXTCAR branded transporter carrying the vehicle",
  width: 1155,
  height: 472,
};

export const DELIVERY_CAR: Photo = {
  src: "/images/delivery-car.png",
  alt: "The delivered car",
  width: 286,
  height: 286,
};
