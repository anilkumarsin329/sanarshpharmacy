/** Business details. Empty values stay hidden on the site; fill them in and they appear in the footer and on the contact page. */
export const site = {
  name: "Sanarsh Pharmacy",
  tagline: "Your Trusted Online Pharmacy",
  phone: "",
  email: "",
  address: "",
  hours: "",
  licence: "",
  pharmacist: "",
  grievance: "",
  freeDelivery: 499,
  deliveryFee: 49,
};
export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
