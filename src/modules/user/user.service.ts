
import { pool } from "../../db/index";
import type { IUser } from "./user.interface";
import bcrypt from "bcryptjs";

const createUserIntoDb = async (payload: IUser) => {
    const { name, email, password, age, role } = payload;

    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
        'INSERT INTO users (name, email, password, age, role) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [name, email, hashedPassword, age, role]
    );
    delete result.rows[0].password;
    return result;
}

const getAllUsersFromDb = async () => {
    const result = await pool.query('SELECT * FROM users');
    return result;
}

const getUserByIdFromDb = async (id: string) => {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    return result;
}

const updateUserInDb = async (id: string, payload: IUser) => {
    const { name, email, password, age, role } = payload;
    const result = await pool.query(
        'UPDATE users SET name = COALESCE($1, name), email = COALESCE($2, email), password = COALESCE($3, password), age = COALESCE($4, age), role = COALESCE($5, role), updated_at = NOW() WHERE id = $6 RETURNING *',
        [name, email, password, age, role, id]
    );
    return result;
}

const deleteUserFromDb = async (id: string) => {
    const result = await pool.query(
        'DELETE FROM users WHERE id = $1 RETURNING *',
        [id]
    );
    return result;
}

export const userService = {
    createUserIntoDb,
    getAllUsersFromDb,
    getUserByIdFromDb,
    updateUserInDb,
    deleteUserFromDb
};