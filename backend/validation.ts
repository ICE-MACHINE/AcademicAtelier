import { Request, Response, NextFunction } from "express";

export const validate = (schema: any) => (req: Request, res: Response, next: NextFunction) => {
  const errors: string[] = [];
  
  Object.keys(schema).forEach((key) => {
    const rules = schema[key];
    const value = req.body[key];

    if (rules.required && !value) {
      errors.push(`${key} is required`);
    }

    if (rules.type && value && typeof value !== rules.type) {
      errors.push(`${key} must be of type ${rules.type}`);
    }

    if (rules.minLength && value && value.length < rules.minLength) {
      errors.push(`${key} must be at least ${rules.minLength} characters long`);
    }

    if (rules.email && value && !/\S+@\S+\.\S+/.test(value)) {
      errors.push(`${key} must be a valid email`);
    }
  });

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  next();
};
