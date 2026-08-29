import * as path from "node:path";
import express from "express";
import { Pool } from "pg";
import passport, { session } from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import 

const Pool = new Pool({
    connectionString: process.env.DATABASE_URL;
})

const app = express()
app.use(express.json()) // Parse incoming JSON request bodies
app.use(session({ secret: "cats", resave: false, saveUnitialiazed: false }))
app.use(passport.session());
app.use(express.urlencoded({ extended: false }))

app.use("/api/auth", authRoutes)

app.listen(3000, (error) => {
    if (error) {
        throw error
    } console.log("app listening at Port 3000!")
})