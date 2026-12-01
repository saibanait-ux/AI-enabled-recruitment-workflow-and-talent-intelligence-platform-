import {
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ActivityService {
  constructor(private prisma: PrismaService) {}

  async checkApplication(userId: string, id: string) {
    const app = await this.prisma.application.findFirst({
      where: { id, userId }
    });
    if (!app) throw new NotFoundException('Application not found');
  }

  async createTask(userId: string, data: any) {
    await this.checkApplication(userId, data.applicationId);
    return this.prisma.task.create({
      data: {
        applicationId: data.applicationId,
        title: data.title,
        description: data.description,
        dueAt: new Date(data.dueAt)
      }
    });
  }

  async getTasks(userId: string) {
    return this.prisma.task.findMany({
      where: { application: { userId } },
      orderBy: { dueAt: 'asc' }
    });
  }

  async completeTask(userId: string, id: string) {
    const task = await this.prisma.task.findFirst({
      where: { id, application: { userId } }
    });
    if (!task) throw new NotFoundException('Task not found');

    return this.prisma.task.update({
      where: { id },
      data: { done: !task.done }
    });
  }

  async createContact(userId: string, data: any) {
    if (data.applicationId) {
      await this.checkApplication(userId, data.applicationId);
    }

    return this.prisma.contact.create({
      data: {
        userId,
        name: data.name,
        email: data.email,
        phone: data.phone,
        title: data.title,
        notes: data.notes,
        applicationId: data.applicationId || null
      }
    });
  }

  async getContacts(userId: string) {
    return this.prisma.contact.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });
  }

  async createNote(userId: string, data: any) {
    await this.checkApplication(userId, data.applicationId);

    return this.prisma.note.create({
      data: {
        applicationId: data.applicationId,
        content: data.content
      }
    });
  }

  async getNotes(userId: string, applicationId: string) {
    await this.checkApplication(userId, applicationId);

    return this.prisma.note.findMany({
      where: { applicationId },
      orderBy: { createdAt: 'desc' }
    });
  }
}
