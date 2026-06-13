import express from 'express';
import cors from 'cors';

import authRouter from './routes/auth.routes.js';
import usersRouter from './routes/users.routes.js';
import projectsRouter from './routes/projects.routes.js';
import tasksRouter from './routes/tasks.routes.js';
import errorMiddleware from './middleware/error.middleware.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/users', usersRouter);
app.use('/api/proyectos', projectsRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/tareas', tasksRouter);
app.use('/api/tasks', tasksRouter);

app.use(errorMiddleware);

export default app;
