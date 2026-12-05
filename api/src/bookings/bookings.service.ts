import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookingDto) {
    const space = await this.prisma.space.findUnique({
      where: { id: dto.spaceId },
    });

    if (!space) {
      throw new NotFoundException('Space not found');
    }

    const startTime = new Date(dto.startTime);
    const endTime = new Date(dto.endTime);
    const date = new Date(dto.date);

    if (
      isNaN(startTime.getTime()) ||
      isNaN(endTime.getTime()) ||
      isNaN(date.getTime())
    ) {
      throw new BadRequestException('Invalid booking date or time');
    }

    if (startTime >= endTime) {
      throw new BadRequestException(
        'Start time must be earlier than end time',
      );
    }

    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        date,
        status: 'CONFIRMED',
        startTime: { lt: endTime },
        endTime: { gt: startTime },
      },
    });

    if (conflict) {
      throw new ConflictException(
        'This space is already booked for that time',
      );
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        date,
        startTime,
        endTime,
        status: 'CONFIRMED',
      },
      include: {
        space: true,
      },
    });
  }

  async findAll() {
    return this.prisma.booking.findMany({
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
        space: true,
      },
      orderBy: { date: 'asc' },
    });
  }
}
