import type { Request, Response } from 'express';

import type { CreateUser } from '../types.js';

import {
  addUserToDB,
  getUsersFromDB,
  getUserFromDB,
  updateUserToDB,
  deleteUserFromDB,
} from '../queries/userQuery.js';

export async function createUser(req: Request, res: Response) {
  try {
    const newUser: CreateUser = req.body;
    const userId = await addUserToDB(newUser);

    return res
      .status(201)
      .json({ message: 'User successfully created', user: { ...newUser, id: userId } });
  } catch (error) {
    console.error('Internal error: ', error);
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function getUsers(req: Request, res: Response) {
  try {
    const users = await getUsersFromDB();

    return res.status(200).json(users);
  } catch (error) {
    console.error('Internal error: ', error);
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function getUser(req: Request<{ id: string }>, res: Response) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: 'Missing id' });
    }
    const user = await getUserFromDB(id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({ id, ...user });
  } catch (error) {
    console.error('Internal error: ', error);
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function updateUser(req: Request<{ id: string }>, res: Response) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: 'Missing id' });
    }

    const user = await getUserFromDB(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const updatedUser = req.body;
    await updateUserToDB(id, updatedUser);

    return res.status(200).json({ message: 'User successfully updated' });
  } catch (error) {
    console.error('Internal error: ', error);
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function deleteUser(req: Request<{ id: string }>, res: Response) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: 'Missing id' });
    }

    const user = await getUserFromDB(id);
    if (!user) {
      return res.status(404).json({ message: 'User does not exist or is already deleted' });
    }

    await deleteUserFromDB(id);

    return res.status(200).json({ message: 'User successfully deleted' });
  } catch (error) {
    console.error('Internal error: ', error);
    return res.status(500).json({ message: 'Server error' });
  }
}
