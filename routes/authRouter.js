import { Router } from 'express';
import {
  getSignUp,
  postSignUp,
  getLogIn,
  postLogIn,
  getLogOut,
} from '../controllers/authController.js';

const authRouter = Router();

authRouter.get('/sign-up', getSignUp);
authRouter.post('/sign-up', postSignUp);

authRouter.get('/log-in', getLogIn);
authRouter.post('/log-in', postLogIn);

authRouter.get('/log-out', getLogOut);

export default authRouter;
