import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  userId?: string;
  role?: string;
}

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(" ")[1];
  
  if (!token) {
    return res.status(401).json({ success: false, message: "No token provided" });
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET || "default-secret");
    (req as any).userId = (verified as any).userId;
    (req as any).role = (verified as any).role;
    next();
  } catch (error) {
    return res.status(403).json({ success: false, message: "Token is not valid" });
  }
};

export const authorize = (roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!roles.includes(req.role || "")) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }
    next();
  };
};
