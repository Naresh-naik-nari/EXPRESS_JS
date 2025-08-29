import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import loginRouter from './ROUTER/loginRouter.js';
import registerRouter from './ROUTER/registerRouter.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect('mongodb://localhost:27017/mydatabase')
.then(() => {
    console.log("Connected to MongoDB");
}).catch((error) => {
    console.error("Error connecting to MongoDB:", error);
});

app.use('/login', loginRouter);
app.use('/register', registerRouter);

app.listen(5000, () => {
    console.log(`server is running http://localhost:5000`)
})
