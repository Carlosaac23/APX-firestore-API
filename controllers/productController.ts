import type { Request, Response } from "express";

type Product = {
  id: number;
  name: string;
  stock: number;
};

let products: Product[] = [];

export function createProduct(req: Request, res: Response) {
  const newProduct = req.body;
  products.push(newProduct);

  res.status(201).json({ message: "Product created", product: newProduct });
}

export function getProducts(req: Request, res: Response) {
  res.status(200).json(products);
}

export function getProduct(req: Request, res: Response) {
  const { id } = req.params;
  const product = products.find((product) => product.id === Number(id));

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(200).json(product);
}

export function updateProduct(req: Request, res: Response) {
  const { id } = req.params;
  const updatedProduct = req.body;
  products = products.map((product) =>
    product.id === Number(id) ? { ...product, ...updatedProduct } : product,
  );

  res.status(200).json({ product: updatedProduct });
}

export function deleteProduct(req: Request, res: Response) {
  const { id } = req.params;
  products = products.filter((product) => product.id !== Number(id));

  res.status(200).json({ message: "Product deleted" });
}
