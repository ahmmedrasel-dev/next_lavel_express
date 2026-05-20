import { type NextFunction, type Request, type Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../db";
import type { ROLES } from "../types";


const auth = (...roles: ROLES[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const token = req.headers.authorization;
            if (!token) {
                return res.status(401).json({ success: false, message: "Unauthorized Access" });
            }

            const decodedToken = jwt.verify(token as string, config.jwtSecret as string) as JwtPayload;

            const userDate = await pool.query(`
            SELECT * FROM users WHERE email=$1
        `, [decodedToken.email]);

            const user = userDate.rows[0];
            if (!user) {
                return res.status(404).json({ success: false, message: "Unauthorized Access" });
            }

            if (!user.is_active) {
                return res.status(403).json({ success: false, message: "Forbidden Access" });
            }

            if (roles.length && !roles.includes(user.role)) {
                return res.status(403).json({ success: false, message: "Unauthorized Access" });
            }

            req.user = decodedToken;



            next();
        } catch (error: any) {
            next(error);
        }
    }
};

export default auth;