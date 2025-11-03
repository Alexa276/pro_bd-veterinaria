import { Request, Response } from 'express';
import pool from './db';

export const getAnimales = async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM animales ORDER BY id ASC');
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener los animales' });
  }
};

export const createAnimal = async (req: Request, res: Response) => {
  try {
    const { nombre, especie, edad, propietario, telefono } = req.body;
    const result = await pool.query(
      'INSERT INTO animales (nombre, especie, edad, propietario, telefono) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [nombre, especie, edad, propietario, telefono]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al crear el registro' });
  }
};
