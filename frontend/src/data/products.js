import truffles from "../assets/images/products/truffles.webp";
import delight from "../assets/images/products/delight.webp";
import tasbih from "../assets/images/products/tasbih.webp";
import dates from "../assets/images/products/dates.webp";
import pralines from "../assets/images/products/pralines.webp";
import bakhoor from "../assets/images/products/bakhoor.webp";
import bonbons from "../assets/images/products/bonbons.webp";
import prayerMat from "../assets/images/products/prayer-mat.webp";

const products = [
  {
    id: 1,
    name: "Rose Pistachio Truffle Box",
    description: "24-piece chocolate assortment",
    price: 3500,
    category: "chocolate",
    image: truffles,
    stock: 25,
    badge: "Bestseller",
    featured: true,
  },

  {
    id: 2,
    name: "Damask Rose Delight",
    description: "400g keepsake confection tin",
    price: 1850,
    category: "candy",
    image: delight,
    stock: 30,
    badge: null,
    featured: true,
  },

  {
    id: 3,
    name: "Blush Pearl 99-Bead Tasbih",
    description: "Gold tassel and velvet gift box",
    price: 2800,
    category: "islamic",
    image: tasbih,
    stock: 15,
    badge: "Gift Favorite",
    featured: true,
  },

  {
    id: 4,
    name: "Ruby Chocolate Dates",
    description: "Stuffed Medjool dates and pistachios",
    price: 2400,
    category: "chocolate",
    image: dates,
    stock: 20,
    badge: null,
    featured: true,
  },

  {
    id: 5,
    name: "Hazelnut Praline Tin",
    description: "Assorted milk and caramel pralines",
    price: 2900,
    category: "chocolate",
    image: pralines,
    stock: 18,
    badge: null,
    featured: false,
  },

  {
    id: 6,
    name: "Oud Bakhoor & Burner Set",
    description: "Ceramic burner and rosewood oud",
    price: 4200,
    category: "islamic",
    image: bakhoor,
    stock: 10,
    badge: "New Arrival",
    featured: false,
  },

  {
    id: 7,
    name: "Pastel Rosewater Bonbons",
    description: "350g hand-wrapped candy assortment",
    price: 1600,
    category: "candy",
    image: bonbons,
    stock: 40,
    badge: null,
    featured: false,
  },

  {
    id: 8,
    name: "Velvet Prayer Mat Gift Set",
    description: "Padded sajadah and matching tasbih",
    price: 4800,
    category: "islamic",
    image: prayerMat,
    stock: 12,
    badge: "Premium",
    featured: false,
  },
];

export default products;