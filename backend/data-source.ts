import "reflect-metadata";
import { DataSource } from "typeorm";
import { User, Course, Enrollment, Favorite } from "./entities.ts";
import dotenv from "dotenv";

dotenv.config();
export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "3306"),
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "academic_atelier",
  synchronize: true, // Set to false in production
  logging: false,
  entities: [User, Course, Enrollment, Favorite],
  migrations: [],
  subscribers: [],
});
