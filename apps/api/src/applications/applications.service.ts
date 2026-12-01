import {
  Injectable,
  NotFoundException
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationDto } from './dto/update-application.dto';
import { Stage } from '@prisma/client';

@Injectable()
export class ApplicationsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateApplicationDto) {
    const companyName = dto.companyName.trim();

    const company = await this.prisma.company.upsert({
      where: { name: companyName },
      update: {},
      create: { name: companyName }
    });

    const stage = dto.stage || Stage.SAVED;

    return this.prisma.application.create({
      data: {
        userId,
        companyId: company.id,
        roleTitle: dto.roleTitle.trim(),
        location: dto.location,
        source: dto.source,
        url: dto.url,
        salaryNote: dto.salaryNote,
        stage,
        jdText: dto.jdText,
        stageHistory: {
          create: { stage }
        }
      },
      include: {
        company: true,
        stageHistory: true
      }
    });
  }

  async findAll(userId: string) {
    return this.prisma.application.findMany({
      where: { userId },
      include: {
        company: true,
        tasks: true,
        docs: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
  }

  async findOne(userId: string, id: string) {
    const application = await this.prisma.application.findFirst({
      where: {
        id,
        userId
      },
      include: {
        company: true,
        tasks: {
          orderBy: { dueAt: 'asc' }
        },
        docs: true,
        notes: {
          orderBy: { createdAt: 'desc' }
        },
        stageHistory: {
          orderBy: { enteredAt: 'asc' }
        }
      }
    });

    if (!application) {
      throw new NotFoundException('Application not found');
    }

    return application;
  }

  async update(
    userId: string,
    id: string,
    dto: UpdateApplicationDto
  ) {
    const existing = await this.prisma.application.findFirst({
      where: { id, userId }
    });

    if (!existing) {
      throw new NotFoundException('Application not found');
    }

    const { companyName, stage, ...fields } = dto;

    return this.prisma.$transaction(async (tx) => {
      let companyId = existing.companyId;

      if (companyName !== undefined) {
        const company = await tx.company.upsert({
          where: { name: companyName.trim() },
          update: {},
          create: { name: companyName.trim() }
        });

        companyId = company.id;
      }

      const updated = await tx.application.update({
        where: { id },
        data: {
          ...fields,
          ...(companyName !== undefined ? { companyId } : {}),
          ...(stage !== undefined ? { stage } : {})
        },
        include: {
          company: true
        }
      });

      if (stage !== undefined && stage !== existing.stage) {
        await tx.applicationStageHistory.create({
          data: {
            applicationId: id,
            stage
          }
        });
      }

      return updated;
    });
  }

  async updateStage(
    userId: string,
    id: string,
    stage: Stage
  ) {
    const existing = await this.prisma.application.findFirst({
      where: { id, userId }
    });

    if (!existing) {
      throw new NotFoundException('Application not found');
    }

    if (existing.stage === stage) {
      return existing;
    }

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.application.update({
        where: { id },
        data: { stage }
      });

      await tx.applicationStageHistory.create({
        data: {
          applicationId: id,
          stage
        }
      });

      return updated;
    });
  }

  async remove(userId: string, id: string) {
    const existing = await this.prisma.application.findFirst({
      where: { id, userId }
    });

    if (!existing) {
      throw new NotFoundException('Application not found');
    }

    await this.prisma.application.delete({
      where: { id }
    });

    return {
      message: 'Application deleted successfully'
    };
  }
        }
