export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: boolean;
};

export type User = {
  id: string;
  name: string;
  lastName: string;
  age: number;
  country: string;
};

export type CreateUser = Omit<User, 'id'>;
export type CreateProduct = Omit<Product, 'id'>;
