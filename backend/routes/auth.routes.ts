import { Router } from "express";
import { AuthService } from "../authService.ts";
import { authMiddleware, AuthRequest } from "../middleware.ts";
import { validate } from "../validation.ts";

const router = Router();

const registerSchema = {
  username: { required: true, minLength: 3 },
  email: { required: true, email: true },
  password: { required: true, minLength: 6 },
  firstName: { required: true },
  lastName: { required: true },
  birthdate: { required: true, date: true },
  role: { required: true, enum: ["student", "teacher"] },
};

const loginSchema = {
  username: { required: true },
  password: { required: true },
};

router.post("/register", validate(registerSchema), async (req, res) => {
  try {
    const result = await AuthService.register(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

router.post("/login", validate(loginSchema), async (req, res) => {
  try {
    const { username, password } = req.body;
    const result = await AuthService.login(username, password);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

// The user specifically asked for 'getInfo'
router.get("/getInfo", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const user = await AuthService.getUserInfo(req.user!.id);
    res.json(user);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

// Alias for 'me' if needed
router.get("/me", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const user = await AuthService.getUserInfo(req.user!.id);
    res.json(user);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
