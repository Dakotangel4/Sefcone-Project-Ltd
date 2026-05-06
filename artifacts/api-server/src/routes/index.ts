import { Router, type IRouter } from "express";
import healthRouter from "./health";
import contactRouter from "./contact";
import chatbotRouter from "./chatbot";

const router: IRouter = Router();

router.use(healthRouter);
router.use(contactRouter);
router.use(chatbotRouter);

export default router;
