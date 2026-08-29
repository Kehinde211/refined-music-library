import type { Request, Response, NextFunction } from "express";

export const requireAuth = async (req: Request, res: Response, next: NextFunction) => {
    try {
        if(req.isAuthenticated()) {
        return next()
    }
    } catch (err) {
        res.status(401).json({ error: "Unauthorized: Please log in first ", err})
    }
}