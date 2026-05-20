import express, { type Application, type Request, type Response } from 'express';
import { userRoute } from './modules/user/user.route';
import { profileRoute } from './modules/profile/profile.route';
import { authRoute } from './modules/auth/auth.route';
import logger from './middleware/logger';
const app: Application = express();



app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.text());



app.get('/', (req: Request, res: Response) => {
    res.send("Hello World");
});


app.use('/api/users', userRoute);
app.use('/api/profiles', profileRoute);
app.use('/api/auth', authRoute);
app.use(logger);


export default app;