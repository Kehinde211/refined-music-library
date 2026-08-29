const { Router } = require("express")
const reviewsRouter = Router()
import { getAlbumReviews, getAReview, createReview, updateReview, deleteReview } from "../controllers/reviews.controllers"

reviewsRouter.get("/reviews", getAlbumReviews)
reviewsRouter.get("/reviews/:id", getAReview)
reviewsRouter.post("/reviews", createReview)
reviewsRouter.patch("/reviews/:id", updateReview)
reviewsRouter.delete("reviews/:id", deleteReview)

module.exports = reviewsRouter;