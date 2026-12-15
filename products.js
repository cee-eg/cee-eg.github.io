// Edit this file to add your real products.
// image: main photo (the mockup). hoverImage: shown on hover. gallery: extra photos in the product view.
// oldPrice: set it for a sale (shows a -% badge), or leave it null.

const STORE = {
  currency: "EGP",
  whatsapp: "200000000000", // your WhatsApp number with country code, no + or spaces (chat button only)
  orderEndpoint: "https://api.web3forms.com/submit", // where orders are sent. Empty = demo mode
  accessKey: "1fe811ad-65d2-411e-b7e5-6ee3986920ed", // Web3Forms access key (public by design)
};

const COLLECTIONS = [
  { id: "tshirts", name: "T-Shirts" },
  { id: "hoodies", name: "Hoodies" },
  { id: "sweatpants", name: "Sweatpants" },
];

const IMG = "assets/products/";

const PRODUCTS = [
  {
    id: 1,
    name: "Camo Lion Tee — Black",
    collection: "tshirts",
    fit: "Boxy fit",
    price: 699,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    image: IMG + "tee-black-front.webp?v=60",
    hoverImage: IMG + "tee-black-back.webp?v=60",
    gallery: [IMG + "tee-black-front.webp?v=60", IMG + "tee-black-back.webp?v=60"],
  },
  {
    id: 2,
    name: "Camo Lion Tee — White",
    collection: "tshirts",
    fit: "Boxy fit",
    price: 699,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White"],
    image: IMG + "tee-white-front.webp?v=60",
    hoverImage: IMG + "tee-white-back.webp?v=60",
    gallery: [IMG + "tee-white-front.webp?v=60", IMG + "tee-white-back.webp?v=60"],
  },
  {
    id: 3,
    name: "Core Sweatpants — Black",
    collection: "sweatpants",
    price: 649,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    image: IMG + "pants-black.webp?v=60",
    hoverImage: null,
    gallery: [IMG + "pants-black.webp?v=60"],
  },
  {
    id: 4,
    name: "Core Sweatpants — Grey",
    collection: "sweatpants",
    price: 649,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Grey"],
    image: IMG + "pants-grey.webp?v=60",
    hoverImage: null,
    gallery: [IMG + "pants-grey.webp?v=60"],
  },
  {
    id: 5,
    name: "Core Hoodie — Black",
    collection: "hoodies",
    fit: "Boxy fit",
    price: 799,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    image: IMG + "hoodie-black.webp?v=60",
    hoverImage: IMG + "hoodie-black-back.webp?v=60",
    gallery: [IMG + "hoodie-black.webp?v=60", IMG + "hoodie-black-back.webp?v=60"],
  },
  {
    id: 6,
    name: "Core Hoodie — Grey",
    collection: "hoodies",
    fit: "Boxy fit",
    price: 799,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Grey"],
    image: IMG + "hoodie-grey.webp?v=60",
    hoverImage: IMG + "hoodie-grey-back.webp?v=60",
    gallery: [IMG + "hoodie-grey.webp?v=60", IMG + "hoodie-grey-back.webp?v=60"],
  },
];

