import { Router } from "express";
import { authController } from "./auth.controller";
import { validateRequest } from "../../middleware/error.middleware";
import { loginZodSchema, signupZodSchema } from "./auth.validation";

const router = Router();

router.post("/signup", validateRequest(signupZodSchema), authController.signUp);
router.post("/login", validateRequest(loginZodSchema), authController.login)

export const authRoute = router;