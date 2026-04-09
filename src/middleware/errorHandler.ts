import { AppError } from "../lib/AppError";
import { ZodError } from "zod";
import type { Request, Response, NextFunction } from "express";

export function errorHandler(
    err: any,
    _req: Request,
    res: Response,
    _next: NextFunction
): void {
    console.log(`[Error]: ${err}`)

    if (err instanceof ZodError) {
        const message = err.issues
          .map((i) => `${i.path.join(".")}: ${i.message}`)
          .join(", ");
        res.status(400).json({ error: message });
        return;
    }

    if (err instanceof AppError) {
        res.status(err.statusCode).json({error: err.message})

        return
    }

    res.status(500).json({error: err.message})
}