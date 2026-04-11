import { Router } from "express";
import { CourseService } from "../courseService.js";
import { authMiddleware, roleGuard, AuthRequest } from "../middleware.js";
import { validate } from "../validation.js";

const router = Router();

const courseSchema = {
  title: { required: true, minLength: 5 },
  description: { required: true, minLength: 10 },
  category: { required: true },
};

router.get("/", async (req, res) => {
  try {
    const courses = await CourseService.getAllCourses();
    res.json(courses);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const course = await CourseService.getCourseById(parseInt(req.params.id));
    res.json(course);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

router.post("/", authMiddleware, roleGuard(["teacher"]), validate(courseSchema), async (req: AuthRequest, res) => {
  try {
    const course = await CourseService.createCourse(req.body, { id: req.user!.id } as any);
    res.json(course);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

router.put("/:id", authMiddleware, roleGuard(["teacher"]), async (req: AuthRequest, res) => {
  try {
    const course = await CourseService.updateCourse(parseInt(req.params.id), req.body, req.user!.id);
    res.json(course);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", authMiddleware, roleGuard(["teacher"]), async (req: AuthRequest, res) => {
  try {
    await CourseService.deleteCourse(parseInt(req.params.id), req.user!.id);
    res.json({ message: "Course deleted" });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

router.post("/:id/enroll", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const enrollment = await CourseService.enroll(req.user!.id, parseInt(req.params.id));
    res.json(enrollment);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

router.post("/:id/favorite", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const result = await CourseService.toggleFavorite(req.user!.id, parseInt(req.params.id));
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
