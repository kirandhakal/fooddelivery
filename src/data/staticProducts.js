import sampleImage from "../assest/sampleImage.jpg";

export const staticProducts = [
  {
    _id: "static-1",
    productName: "Noise Cancelling Earbuds Pro",
    brandName: "ShopBuddy",
    category: "electronics",
    subcategory: "earbuds",
    price: 5999,
    selling_price: 4499,
    stock: 35,
    description: "Lightweight wireless earbuds with active noise cancellation.",
    productImage: [sampleImage],
    isStatic: true,
  },
  {
    _id: "static-2",
    productName: "Smart Fitness Watch S2",
    brandName: "ShopBuddy",
    category: "wearables",
    subcategory: "smart_watch",
    price: 7499,
    selling_price: 5499,
    stock: 22,
    description: "AMOLED display smartwatch with heart rate and sleep tracking.",
    productImage: [sampleImage],
    isStatic: true,
  },
  {
    _id: "static-3",
    productName: "Portable Bluetooth Speaker Mini",
    brandName: "ShopBuddy",
    category: "audio",
    subcategory: "speaker",
    price: 3999,
    selling_price: 2999,
    stock: 41,
    description: "Compact speaker with deep bass and IPX5 splash resistance.",
    productImage: [sampleImage],
    isStatic: true,
  },
  {
    _id: "static-4",
    productName: "Mechanical Keyboard K87",
    brandName: "ShopBuddy",
    category: "accessories",
    subcategory: "keyboard",
    price: 6999,
    selling_price: 5199,
    stock: 18,
    description: "RGB mechanical keyboard with tactile switches and hot-swap support.",
    productImage: [sampleImage],
    isStatic: true,
  },
  {
    _id: "static-5",
    productName: "Ergonomic Wireless Mouse M3",
    brandName: "ShopBuddy",
    category: "accessories",
    subcategory: "mouse",
    price: 2499,
    selling_price: 1799,
    stock: 50,
    description: "Silent-click wireless mouse with adjustable DPI and long battery life.",
    productImage: [sampleImage],
    isStatic: true,
  },
  {
    _id: "static-6",
    productName: "Fast Charging Power Bank 20000mAh",
    brandName: "ShopBuddy",
    category: "mobile_accessories",
    subcategory: "power_bank",
    price: 4599,
    selling_price: 3399,
    stock: 29,
    description: "Dual output power bank with Type-C input and fast charging support.",
    productImage: [sampleImage],
    isStatic: true,
  },
];

export const staticCategoryProducts = staticProducts.reduce((acc, current) => {
  const key = current.subcategory || current.category;
  const exists = acc.find((item) => (item.subcategory || item.category) === key);
  if (!exists) acc.push(current);
  return acc;
}, []);
