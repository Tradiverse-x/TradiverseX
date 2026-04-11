import { Router, type IRouter } from "express";
import healthRouter from "./health";
import openaiRouter from "./openai/index";
import authRouter from "./auth";
import tradesRouter from "./trades";
import passwordResetRouter from "./password-reset";
import marketNewsRouter from "./market-news";
import pricesRouter from "./prices";
import simulatorRouter from "./simulator";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/openai", openaiRouter);
router.use("/auth", authRouter);
router.use("/trades", tradesRouter);
router.use("/auth/password-reset", passwordResetRouter);
router.use("/market-news", marketNewsRouter);
router.use("/prices", pricesRouter);
router.use("/simulator", simulatorRouter);

export default router;
