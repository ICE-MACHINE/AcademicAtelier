import { AppDataSource } from "./data-source.js";
import { Course, User, Enrollment, Favorite } from "./entities.js";

const courseRepository = AppDataSource.getRepository(Course);
const enrollmentRepository = AppDataSource.getRepository(Enrollment);
const favoriteRepository = AppDataSource.getRepository(Favorite);

export class CourseService {
  static async getAllCourses() {
    return await courseRepository.find({ relations: ["teacher"] });
  }

  static async getCourseById(id: number) {
    return await courseRepository.findOne({ where: { id }, relations: ["teacher"] });
  }

  static async createCourse(courseData: any, teacher: User) {
    const course = courseRepository.create({
      ...courseData,
      teacher,
    });
    return await courseRepository.save(course);
  }

  static async updateCourse(id: number, courseData: any, teacherId: number) {
    const course = await courseRepository.findOne({ where: { id }, relations: ["teacher"] });
    if (!course || course.teacher.id !== teacherId) {
      throw new Error("Unauthorized or course not found");
    }
    Object.assign(course, courseData);
    return await courseRepository.save(course);
  }

  static async deleteCourse(id: number, teacherId: number) {
    const course = await courseRepository.findOne({ where: { id }, relations: ["teacher"] });
    if (!course || course.teacher.id !== teacherId) {
      throw new Error("Unauthorized or course not found");
    }
    return await courseRepository.remove(course);
  }

  static async enroll(userId: number, courseId: number) {
    const student = { id: userId } as User;
    const course = { id: courseId } as Course;
    
    const existing = await enrollmentRepository.findOne({ where: { student: { id: userId }, course: { id: courseId } } });
    if (existing) return existing;

    const enrollment = enrollmentRepository.create({ student, course });
    return await enrollmentRepository.save(enrollment);
  }

  static async toggleFavorite(userId: number, courseId: number) {
    const user = { id: userId } as User;
    const course = { id: courseId } as Course;

    const existing = await favoriteRepository.findOne({ where: { user: { id: userId }, course: { id: courseId } } });
    if (existing) {
      await favoriteRepository.remove(existing);
      return { favorited: false };
    } else {
      const favorite = favoriteRepository.create({ user, course });
      await favoriteRepository.save(favorite);
      return { favorited: true };
    }
  }
}
