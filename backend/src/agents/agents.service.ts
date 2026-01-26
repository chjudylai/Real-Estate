import { Injectable } from '@nestjs/common';
import { CreateAgentDto } from './dto/create-agent.dto';
import { UpdateAgentDto } from './dto/update-agent.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AgentsService {
  constructor(private readonly prisma: PrismaService) { }

  create(createAgentDto: CreateAgentDto) {
    return this.prisma.agent.create({
      data: createAgentDto,
    });
  }

  findAll() {
    return this.prisma.agent.findMany({
      orderBy: { createdAt: 'desc' },
      include: { leases: true }
    });
  }

  findOne(id: number) {
    return this.prisma.agent.findUnique({
      where: { id },
      include: { leases: true }
    });
  }

  update(id: number, updateAgentDto: UpdateAgentDto) {
    return this.prisma.agent.update({
      where: { id },
      data: updateAgentDto,
    });
  }

  remove(id: number) {
    return this.prisma.agent.delete({
      where: { id },
    });
  }
}
