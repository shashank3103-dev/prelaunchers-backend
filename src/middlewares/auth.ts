import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwt";
import { AppError } from "../utils/http";

export interface AuthedRequest extends Request {
  user?: { sub: string; role: "BUILDER" | "DEALER" | "INVESTOR" | "ADMIN"};
}

export function auth(required = true) {
  return (req: AuthedRequest, _res: Response, next: NextFunction) => {
    const header = req.headers.authorization;
    if (!header) {
      if (!required) return next();
      throw new AppError("Unauthorized", 401);
    }
    const token = header.replace(/^Bearer\s+/i, "");
    try {
      const decoded = verifyAccessToken(token);
      req.user = decoded;
      next();
    } catch {
      throw new AppError("Invalid token", 401);
    }
  };
}


