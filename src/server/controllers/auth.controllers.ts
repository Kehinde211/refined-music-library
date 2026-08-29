import bcrypt from "bcryptjs"
import type { Request, Response, NextFunction } from "express";
import { body, validationResult } from "express-validator";
import { prisma } from "../db.ts"
import passport from "passport";

interface SignUpRequest extends Request {
    body: {
        email: string;
        password: string;
        confirmPassword: string;
    }
}

export const signupValidators = [
    body("email").trim().isEmail().withMessage("A valid email is required").normalizeEmail(),
    body("password").trim().isLength({ min: 8 }).withMessage("Password must be at least 8 characters"),
    body("confirmPassword").custom((value, { req }) => {
        if (value !== req.body.password) throw new Error("Passwords do not match");
        return true;
    })
]


export const signUp = async (req: SignUpRequest, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
    }

    const { email, password } = req.body;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
        return res.status(409).json({ error: "User already exists" })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({
        data: {
            email: email,
            hashedPassword: hashedPassword,
        },
        select: {
            id: true,
            email: true,
        }
    })

    req.login(user, (err) => {
        if (err) {
            return res.status(500).json({ error: "Signed up, but auto-log-in failed " });
        } res.status(201).json({ user })
    })
}

export const login = (req: Request, res: Response, next: NextFunction) => {
    passport.authenticate('local', (err, user, info) => {
        if (err) return next(err)
        if (!user) {
            return res.status(401).json({
                error: info?.message || "Login failed"
            })
        }
        req.login(user, (err) => {
            if (err) return next(err);
            res.json({
                user: {
                    id: user.id,
                    email: user.email
                }
            })
        })
    })(req, res, next)
}