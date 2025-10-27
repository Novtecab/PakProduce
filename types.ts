
export interface Product {
  id: number;
  name: string;
  description: string;
  longDescription: string;
  imageUrl: string;
}

export enum ShippingMethod {
  Air = 'Air Freight',
  Sea = 'Sea Container',
}
