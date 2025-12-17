import { Injectable, NotFoundException } from '@nestjs/common';
import { TasksRepository } from './tasks.repository';
import { Task } from './task.entity';
// import { v4 as uuidV4 } from 'uuid';
import { CreateTaskDTO } from './dto/create-task.dto';
import { TaskStatus } from './task.model';

@Injectable()
export class TasksService {
  constructor(
    // @InjectRepository(Task) private tasksRepository: TasksRepository,
    private readonly tasksRepository: TasksRepository,
  ) {}

  async getAllTasks(status?: TaskStatus, search?: string): Promise<Task[]> {
    const result = await this.tasksRepository.getTasks({ status, search });
    return result;
  }

  async getTaskById(id: string): Promise<Task> {
    const task = await this.tasksRepository.findOne({ where: { id } });
    if (!task) {
      throw new NotFoundException('Task not found');
    }
    return task;
  }

  async deleteTaskById(id: string): Promise<void> {
    await this.tasksRepository.deleteTask(id);
  }

  createTask(createTaskDto: CreateTaskDTO): Promise<Task> {
    return this.tasksRepository.createTask(createTaskDto);
  }

  async updateTaskById(id: string, status: TaskStatus): Promise<Task> {
    const task = await this.getTaskById(id);
    task.status = status;
    await this.tasksRepository.save(task);
    return task;
  }
}
