import { Injectable } from '@nestjs/common';
import { CreateLeaseDto } from './dto/create-lease.dto';
import { UpdateLeaseDto } from './dto/update-lease.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LeasesService {
  constructor(private readonly prisma: PrismaService) { }

  create(createLeaseDto: CreateLeaseDto) {
    return this.prisma.lease.create({
      data: createLeaseDto,
    });
  }

  findAll() {
    return this.prisma.lease.findMany({
      include: {
        property: true,
        tenant: true,
      },
    });
  }

  findOne(id: number) {
    return this.prisma.lease.findUnique({
      where: { id },
      include: {
        property: true,
        tenant: true,
      },
    });
  }

  update(id: number, updateLeaseDto: UpdateLeaseDto) {
    return this.prisma.lease.update({
      where: { id },
      data: updateLeaseDto,
    });
  }

  remove(id: number) {
    return this.prisma.lease.delete({
      where: { id },
    });
  }
}
