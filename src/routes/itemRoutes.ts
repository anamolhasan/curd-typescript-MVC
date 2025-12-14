import { Router } from "express";
import { getItems } from "../controllers/itemController";



const router = Router()

router.get('/', getItems)
router.get('/:id')

export default router