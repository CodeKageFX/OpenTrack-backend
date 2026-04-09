import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../services/auth.services";
import { AppError } from "../lib/AppError";

import { TokenPayload } from "../types/definitions";
import { prisma } from "../lib/prisma";

declare global {
    namespace Express {
        interface Request {
            user?: TokenPayload
        }
    }
}

export async function authenticate(
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer "))
    throw new AppError("No token provided", 401);

  const token = authHeader.split(" ")[1];

  if (!token) return next(new AppError("No token provided", 401))

  const payload = verifyToken(token);

  const user = await prisma.user.findUnique({ where: {id: payload.id} })
  if (!user) throw new AppError("User no longer exists. Login again.", 401);

  req.user = payload;

  next()
}