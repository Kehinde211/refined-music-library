import type { Response, Request, NextFunction } from "express";
import { pool } from "../config/db";

export const getAllAlbums = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { rows } = await pool.query('SELECT * FROM albums')
        return res.json(rows)
    } catch (err) {
        next(err)
    }
}

export const getAnAlbum = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const { rows } = await pool.query('SELECT * from albums WHERE id = $1', [id])
        if (rows.length === 0) {
            return res.status(404).json("Album cannot be found")
        }
        return res.json(rows[0])
    } catch (err) {
        next(err)
    }
}

export const createAnAlbum = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { title, name } = req.body;
        const { rows } = await pool.query("INSERT INTO albums (title, name) VALUES ($1 $2) RETURNING *", [title, name])
        return res.status(201).json(rows[0])
    } catch (err ) {
        next(err)
    }
}