import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne } from "typeorm";

export enum UserRole {
  STUDENT = "student",
  TEACHER = "teacher",
}

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", unique: true })
  username!: string;

  @Column({ type: "varchar", unique: true })
  email!: string;

@Column({ type: "varchar" })
  password!: string;

  @Column({ type: "enum", enum: UserRole, default: UserRole.STUDENT })
  role!: UserRole;

  @Column({ type: "varchar", nullable: true })
  firstName?: string;

  @Column({ type: "varchar", nullable: true })
  lastName?: string;

  @Column({ type: "date", nullable: true })
  birthDate?: string;

  @OneToMany(() => Course, (course) => course.teacher)
  courses?: Course[];

  @OneToMany(() => Enrollment, (enrollment) => enrollment.student)
  enrollments?: Enrollment[];

  @OneToMany(() => Favorite, (favorite) => favorite.user)
  favorites?: Favorite[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}

@Entity()
export class Course {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar" })
  title!: string;

  @Column("text")
  description!: string;

  @Column({ type: "varchar", nullable: true })
  category?: string;

  @Column({ type: "varchar", nullable: true })
  imageUrl?: string;

  @ManyToOne(() => User, (user) => user.courses)
  teacher!: User;

  @OneToMany(() => Enrollment, (enrollment) => enrollment.course)
  enrollments?: Enrollment[];

  @OneToMany(() => Favorite, (favorite) => favorite.course)
  favorites?: Favorite[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}

@Entity()
export class Enrollment {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, (user) => user.enrollments)
  student!: User;

  @ManyToOne(() => Course, (course) => course.enrollments)
  course!: Course;

  @Column({ type: "int", default: 0 })
  progress!: number;

  @CreateDateColumn()
  createdAt!: Date;
}

@Entity()
export class Favorite {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, (user) => user.favorites)
  user!: User;

  @ManyToOne(() => Course, (course) => course.favorites)
  course!: Course;

  @CreateDateColumn()
  createdAt!: Date;
}
