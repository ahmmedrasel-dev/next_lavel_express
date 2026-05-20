import bcrypt from "bcryptjs";
import { pool } from "../../db";
import jwt from "jsonwebtoken";
import config from "../../config";

const userLoginIntoDB = async (payload: { email: string, password: string }) => {
    const { email, password } = payload;
    // 1. Check if the user exists
    // 2. Compare the password,
    // 3. Generate Token;

    const userDate = await pool.query(`
            SELECT * FROM users WHERE email=$1
        `, [email]);
    if (userDate.rows.length === 0) {
        throw new Error("Credential is not valid");
    }
    const user = userDate.rows[0];

    const isPasswrodMatch = await bcrypt.compare(password, user.password);
    if (!isPasswrodMatch) {
        throw new Error("Credential is not valid");
    }

    const jsonPayload = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        is_active: user.is_active,
    };

    // Generate Token
    const accessToken = jwt.sign(
        jsonPayload,
        config.jwtSecret as string,
        { expiresIn: '1d' }
    );

    return { accessToken };
}

export const authService = {
    userLoginIntoDB,
}