import type { Request, Response } from 'express';

import type { CreateProduct } from '../types.js';

import {
  addProductToDB,
  getProductsFromDB,
  getProductFromDB,
  updateProductToDB,
  deleteProductFromDB,
} from '../queries/productQuery.js';

export async function createProduct(req: Request, res: Response) {
  try {
    const newProduct: CreateProduct = req.body;
    const productId = await addProductToDB(newProduct);

    return res
      .status(201)
      .json({ message: 'Product successfully created', product: { ...newProduct, id: productId } });
  } catch (error) {
    console.error('Internal error: ', error);
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function getProducts(req: Request, res: Response) {
  try {
    const products = await getProductsFromDB();

    return res.status(200).json(products);
  } catch (error) {
    console.error('Internal error: ', error);
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function getProduct(req: Request<{ id: string }>, res: Response) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: 'Missing id' });
    }
    const product = await getProductFromDB(id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.status(200).json({ id, ...product });
  } catch (error) {
    console.error('Internal error: ', error);
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function updateProduct(req: Request<{ id: string }>, res: Response) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: 'Missing id' });
    }

    const product = await getProductFromDB(id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const updatedProduct = req.body;
    await updateProductToDB(id, updatedProduct);

    return res.status(200).json({ message: 'Product successfully updated' });
  } catch (error) {
    console.error('Internal error: ', error);
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function deleteProduct(req: Request<{ id: string }>, res: Response) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: 'Missing id' });
    }

    const product = await getProductFromDB(id);
    if (!product) {
      return res.status(404).json({ message: 'Product does not exist or is already deleted' });
    }

    await deleteProductFromDB(id);

    return res.status(200).json({ message: 'Product successfully deleted' });
  } catch (error) {
    console.error('Internal error: ', error);
    return res.status(500).json({ message: 'Server error' });
  }
}
