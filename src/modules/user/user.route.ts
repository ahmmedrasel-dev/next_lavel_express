import { Router } from "express";
import { userController } from "./user.controller";
import auth from "../../middleware/auth";
import { USER_ROLES } from "../../types";

const router = Router();



router.post('/', userController.createUser);
router.get('/', auth(USER_ROLES.AGENT, USER_ROLES.ADMIN, USER_ROLES.USER), userController.getAllUsers);
router.get('/:id', userController.getUserById)
router.put('/:id', userController.updateUserById)
router.delete('/:id', userController.deleteUserById)


export const userRoute: Router = router;