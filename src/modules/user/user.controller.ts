import type { Request, Response } from "express";
import { userService } from "./user.service";


const createUser = async (req: Request, res: Response) => {
//   const { name, email, password, age } = req.body;

  try {
    const result = await userService.createUserIntoDb(req.body);
    res.status(200).json({
      success: true,
      message: 'User created successfully',
      data: result.rows[0],
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    })
  }
  
}

const getAllUsers = async (req: Request, res: Response) => {
  try {
    const result = await userService.getAllUsersFromDb();
    res.status(200).json({
      success: true,
      message: 'Users fetched successfully',
      data: result.rows,
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    })
  }
  
}

const getUserById = async(req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const result = await userService.getUserByIdFromDb(id as string);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
        data: null,
      })
    }
    res.status(200).json({
      success: true,
      message: 'User fetched successfully',
      data: result.rows[0],
    })
  }catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    })
  }
}

const updateUserById = async(req: Request, res: Response) => {
  const { id } = req.params;
  const { name, email, password, age } = req.body;
  try {
    const result = await userService.updateUserInDb(id as string, req.body);
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
        data: null,

      });
    }
    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      data: result.rows[0],
    });
  }catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    })
  }
}

const deleteUserById = async(req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const result = await userService.deleteUserFromDb(id as string);
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: 'User deleted successfully',
      data: result.rows[0],
    });
  }catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    })
  }
}

export const userController = {
    createUser,
    getAllUsers,
    getUserById,
    updateUserById,
    deleteUserById
};