import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { Task } from './task.entity';
import type { TaskStatus } from './task.model';
import { CreateTaskDTO } from './dto/create-task.dto';
import { GetTaskDTO } from './dto/get-task.dto';

@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Get()
  getAllTasks(@Query() query: GetTaskDTO): Promise<Task[]> {
    const { status, search } = query;
    return this.tasksService.getAllTasks(status, search);
  }

  @Get('/:id')
  getTaskById(@Param('id', new ParseUUIDPipe()) id: string): Promise<Task> {
    return this.tasksService.getTaskById(id);
  }

  @Patch('/:id/status')
  updateTaskById(
    @Param('id') id: string,
    @Body('status') statusDTO: TaskStatus,
  ): Promise<Task> {
    return this.tasksService.updateTaskById(id, statusDTO);
  }

  @Delete('/:id')
  deleteTaskById(@Param('id', new ParseUUIDPipe()) id): Promise<void> {
    return this.tasksService.deleteTaskById(id);
  }

  @Post()
  createTask(@Body() createTaskDto: CreateTaskDTO): Promise<Task> {
    return this.tasksService.createTask(createTaskDto);
  }
}
