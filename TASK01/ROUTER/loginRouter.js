import { LoginController } from '../CONTROLLERS/logincontroller.js';
import express from 'express';

const loginRouter = express.Router();

loginRouter.post('/', LoginController);

export default loginRouter;
