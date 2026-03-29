import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../services/auth.services";
import { AppError } from "../lib/AppError";

import { TokenPayload } from "../types/definitions";

declare global {
    namespace Express {
        interface Request {
            user?: TokenPayload
        }
    }
}

export function authenticate(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer "))
    throw new AppError("No token provided", 401);

  const token = authHeader.split(" ")[1];

  if (!token) return next(new AppError("No token provided", 401))

  const payload = verifyToken(token);

  req.user = payload;

  next()
}