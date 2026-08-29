import type { Request, Response, NextFunction } from "express";
import { pool } from "../config/db";

// READ ALL
export const getAlbumReviews = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { rows } = await pool.query('SELECT * FROM reviews');
        return res.json(rows);
    } catch (err) {
        next(err);
    }
};

// READ ONE
export const getAReview = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const { rows } = await pool.query('SELECT * FROM reviews WHERE id = $1', [id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Review not found' });
        }
        return res.json(rows[0]);
    } catch (err) {
        next(err);
    }
};

// CREATE
export const createReview = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { title, writer, review } = req.body;
        const { rows } = await pool.query(
            'INSERT INTO reviews (title, writer, review) VALUES ($1, $2, $3) RETURNING *',
            [title, writer, review]
        );
        res.status(201).json(rows[0]);
    } catch (err) {
        next(err);
    }
};

// UPDATE
export const updateReview = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const { title, writer, review } = req.body;
        const { rows } = await pool.query(
            'UPDATE reviews SET title = COALESCE($1, title), writer = COALESCE($2, writer), review = COALESCE($3, review) WHERE id = $4 RETURNING *',
            [title, writer, review, id]
        );
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Review not found' });
        }
        res.json(rows[0]);
    } catch (err) {
        next(err);
    }
};

// DELETE
export const deleteReview = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const { rowCount } = await pool.query('DELETE FROM reviews WHERE id = $1', [id]);
        if (rowCount === 0) {
            return res.status(404).json({ message: 'Review not found' });
        }
        res.status(200).json({ message: 'Review deleted successfully' });
    } catch (err) {
        next(err);
    }
};