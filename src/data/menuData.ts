import type { MenuItem } from "../types";

const menu: MenuItem[] = [
  { id: 1, name: "Margherita Pizza", desc: "Classic tomato, mozzarella & fresh basil", price: 249, category: "Pizza", image: "https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?w=400&h=300&fit=crop", veg: true, rating: 4.5 },
  { id: 2, name: "Paneer Biryani", desc: "Fragrant basmati rice with spiced paneer", price: 199, category: "Biryani", image: "https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?w=400&h=300&fit=crop", veg: true, rating: 4.7 },
  { id: 3, name: "Chicken Burger", desc: "Crispy chicken patty with lettuce & sauce", price: 179, category: "Burger", image: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?w=400&h=300&fit=crop", veg: false, rating: 4.3 },
  { id: 4, name: "Veg Momos", desc: "Steamed dumplings with spicy red chutney", price: 99, category: "Snacks", image: "https://images.pexels.com/photos/955137/pexels-photo-955137.jpeg?w=400&h=300&fit=crop", veg: true, rating: 4.6 },
  { id: 5, name: "Masala Dosa", desc: "Crispy dosa with potato masala filling", price: 129, category: "South Indian", image: "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?w=400&h=300&fit=crop", veg: true, rating: 4.8 },
  { id: 6, name: "Chicken Biryani", desc: "Aromatic basmati rice with tender chicken", price: 249, category: "Biryani", image: "https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?w=400&h=300&fit=crop", veg: false, rating: 4.9 },
  { id: 7, name: "Paneer Pizza", desc: "Loaded with fresh paneer & bell peppers", price: 279, category: "Pizza", image: "https://images.pexels.com/photos/4109111/pexels-photo-4109111.jpeg?w=400&h=300&fit=crop", veg: true, rating: 4.4 },
  { id: 8, name: "French Fries", desc: "Crispy golden fries with ketchup dip", price: 79, category: "Snacks", image: "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?w=400&h=300&fit=crop", veg: true, rating: 4.2 },
  { id: 9, name: "Veg Burger", desc: "Aloo tikki patty with fresh veggies", price: 129, category: "Burger", image: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?w=400&h=300&fit=crop", veg: true, rating: 4.1 },
  { id: 10, name: "Idli Sambar", desc: "Soft idlis with hot sambar & coconut chutney", price: 89, category: "South Indian", image: "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?w=400&h=300&fit=crop", veg: true, rating: 4.6 },
  { id: 11, name: "Cold Coffee", desc: "Chilled blended coffee with whipped cream", price: 99, category: "Drinks", image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?w=400&h=300&fit=crop", veg: true, rating: 4.5 },
  { id: 12, name: "Mango Lassi", desc: "Fresh mango blended with creamy yogurt", price: 79, category: "Drinks", image: "https://images.pexels.com/photos/1346347/pexels-photo-1346347.jpeg?w=400&h=300&fit=crop", veg: true, rating: 4.7 },
];

export default menu;