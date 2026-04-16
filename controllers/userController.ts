import type { Request, Response } from 'express';
import type { QuerySnapshot } from 'firebase-admin/firestore';

import { usersRef } from '../firebase/config.js';

console.log('Users:', await usersRef.get());

import type { User } from '../types.js';

let users: User[] = [];

export function createUser(req: Request, res: Response) {
  const newUser = req.body;
  users.push(newUser);

  res.status(201).json({ message: 'User created', user: newUser });
}

export function getUsers(req: Request, res: Response) {
  res.status(200).json(users);
}

export function getUser(req: Request, res: Response) {
  const { id } = req.params;
  const user = users.find(user => user.id === Number(id));

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.status(200).json(user);
}

export function updateUser(req: Request, res: Response) {
  const { id } = req.params;
  const updatedUser = req.body;
  users = users.map(user => (user.id === Number(id) ? { ...user, ...updatedUser } : user));

  res.status(200).json({ user: updatedUser });
}

export function deleteUser(req: Request, res: Response) {
  const { id } = req.params;
  users = users.filter(user => user.id !== Number(id));

  res.status(200).json({ message: 'User deleted' });
}
