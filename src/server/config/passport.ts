import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcryptjs";
import { prisma } from "../db.js"

passport.use(new LocalStrategy(
    { usernameField: "email" }, 
    async (email, password, done) => {
        try {
            const user = await prisma.user.findUnique({ where : { email }});

            if (!user) {
                return done(null, false, { message: "Incorrect email or password"})
            }
            const match = await bcrypt.compare(password, user.hashedPassword);

            if (!match) {
                return done(null, false, { message: "Passwords do not match"})
            }
            return done(null, user)
        } catch (err) {
            return done (err)
        }
    }
))

passport.serializeUser((user, done) => done(null, user.id));

export default passport;