import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';

@Injectable()
export class PostService {
  private readonly logger = new Logger(PostService.name);

  constructor(private prisma: PrismaService) {}

  posts(params: {
    skip?: number;
    take?: number;
    cursor?: any;
    where?: any;
    orderBy?: any;
  }): Promise<any[]> {
    const { skip, take, cursor, where, orderBy } = params;
    return this.prisma.post.findMany({ skip, take, cursor, where, orderBy });
  }

  createPost(data: any): Promise<any> {
    return this.prisma.post.create({ data });
  }

  updatePost(params: { where: any; data: any }): Promise<any> {
    const { where, data } = params;
    return this.prisma.post.update({
      data,
      where,
    });
  }

  deletePost(where: any): Promise<any> {
    return this.prisma.post.delete({ where });
  }
}
