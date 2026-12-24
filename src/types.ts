export interface MenuItem {
  id: number; name: string; desc: string; price: number;
  category: string; image: string; veg: boolean; rating: number;
}
export interface CartItem extends MenuItem { qty: number }
