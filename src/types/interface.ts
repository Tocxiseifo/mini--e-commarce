export interface Product {
  id: number | string;
  title: string;
  price: number ;
  category: string;
  image: string;
  inStock: boolean;
}
export interface CartItem extends Product {
  quantity: number;
}