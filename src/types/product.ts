export interface Product {
  _id: string;
  userId: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductInput {
  name: string;
  description: string;
  price: number;
  image?: string;
  category: string;
}

export interface UpdateProductInput extends Partial<CreateProductInput> {}
