import express from 'express';
import { register, signin, signout, refresh } from '../controller/authController.js';

const router = express.Router();

router.post("/register", register);
router.post("/signin", signin);
router.post("/signout", signout);
router.post("/refresh", refresh);

export default router;