import { Router } from "express";
import { getAllAlbums, getAnAlbum, createAnAlbum } from "../controllers/album.controller";
const albumRouter = Router()

albumRouter.get("/", getAllAlbums)
albumRouter.get("/albums/:id", getAnAlbum)
albumRouter.post("/albums", createAnAlbum)
albumRouter.patch("/albums/:id", updateAnAlbum);
albumRouter.delete("/albums/:id", deleteAlbum)

module.exports = albumRouter;