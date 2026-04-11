import { AppDataSource } from "./data-source.ts";
import { User, UserRole } from "./entities.ts";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const userRepository = AppDataSource.getRepository(User);
const JWT_SECRET = process.env.JWT_SECRET || "supersecret";

export class AuthService {
  static async register(userData: any) {
    const { username, email, password, role, firstName, lastName, birthDate } = userData;
    
    const existingUser = await userRepository.findOne({ where: [{ email }, { username }] });
    if (existingUser) {
      throw new Error("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = userRepository.create({
      username,
      email,
      password: hashedPassword,
      role: role || UserRole.STUDENT,
      firstName,
      lastName,
      birthDate,
    });

    await userRepository.save(user);
    return this.generateToken(user);
  }

  static async login(username: string, password: string) {
    const user = await userRepository.findOne({ where: { username } });
    if (!user) {
      throw new Error("Invalid credentials");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error("Invalid credentials");
    }

    return this.generateToken(user);
  }

  static generateToken(user: User) {
    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: "1d" }
    );
    return { token, user: { id: user.id, username: user.username, role: user.role, email: user.email } };
  }

  static async getUserInfo(userId: number) {
    const user = await userRepository.findOne({ 
      where: { id: userId },
      relations: ["enrollments", "enrollments.course", "favorites", "favorites.course", "courses"]
    });
    if (!user) {
      throw new Error("User not found");
    }
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}
