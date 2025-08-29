import { RegisterController } from '../CONTROLLERS/registercontroller.js';
import express from 'express';

const registerRouter = express.Router();

registerRouter.post('/', RegisterController);

export default registerRouter;
