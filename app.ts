import express from 'express';
import routes from './src/api/routes';
import cors from 'cors';
import errorHandler from './src/middlewares/errorHandler';
import { setupSwagger } from './src/config/swagger';
import moment from 'moment-timezone';
process.env.TZ = "Asia/Jakarta";

const app = express();
app.use(cors({
    origin: "*",
    methods: "*",
    allowedHeaders: "*",
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

setupSwagger(app);

app.use('/api', routes);


app.use(errorHandler); 

export default app;