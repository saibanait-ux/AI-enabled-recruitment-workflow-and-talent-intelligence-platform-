import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Stage } from '@prisma/client';

@Injectable()
export class ReportsService {
  constructor(private prisma: PrismaService) {}

  async summary(userId: string) {
    const applications = await this.prisma.application.findMany({
      where: { userId },
      include: { stageHistory: true }
    });

    const total = applications.length;

    const stages = Object.values(Stage).map(stage => ({
      stage,
      count: applications.filter(app => app.stage === stage).length
    }));

    const progressed = applications.filter(app =>
      ![Stage.SAVED, Stage.APPLIED].includes(app.stage)
    ).length;

    const offers = applications.filter(app =>
      [Stage.OFFER, Stage.ACCEPTED].includes(app.stage)
    ).length;

    const weekly = Array.from({ length: 7 }, (_, index) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - index));
      date.setHours(0, 0, 0, 0);

      const nextDate = new Date(date);
      nextDate.setDate(nextDate.getDate() + 1);

      return {
        date: date.toISOString().slice(0, 10),
        applications: applications.filter(app =>
          app.createdAt >= date && app.createdAt < nextDate
        ).length
      };
    });

    const responseTimes = applications.flatMap(app => {
      const firstResponse = app.stageHistory
        .filter(history =>
          ![Stage.SAVED, Stage.APPLIED].includes(history.stage)
        )
        .sort((a, b) =>
          a.enteredAt.getTime() - b.enteredAt.getTime()
        )[0];

      return firstResponse
        ? [(firstResponse.enteredAt.getTime() - app.createdAt.getTime()) / 86400000]
        : [];
    });

    const averageResponseDays = responseTimes.length
      ? Number((responseTimes.reduce((a, b) => a + b, 0) /
          responseTimes.length).toFixed(1))
      : 0;

    return {
      totalApplications: total,
      stageFunnel: stages,
      weeklyApplications: weekly,
      responseRate: total
        ? Number((progressed / total * 100).toFixed(1))
        : 0,
      offerRate: total
        ? Number((offers / total * 100).toFixed(1))
        : 0,
      averageResponseDays
    };
  }
}
