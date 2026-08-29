import { Router } from "express";
import { signUp, login, signupValidators } from "../controllers/auth.controllers";

const router = Router();

router.post("/sign-up", signUp, signupValidators);
router.post("/login", login)


export default router;