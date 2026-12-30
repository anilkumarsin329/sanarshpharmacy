/** Business details. Replace the sample values before going live. */
export const site = {
  name: "Sanarsh Pharmacy",
  tagline: "Your Trusted Online Pharmacy",
  phone: "+91 00000 00000",
  email: "care@sanarsh.example",
  address: "Store address to be added",
  hours: "Monday to Saturday, 9 am to 9 pm",
  licence: "To be added before launch",
  pharmacist: "To be added before launch",
  grievance: "To be added before launch",
  freeDelivery: 499,
  deliveryFee: 49,
};
export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
