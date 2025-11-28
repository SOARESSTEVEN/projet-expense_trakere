import { Injectable, Logger } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

export type User = {
  userId: number;
  email: string;
  password: string;
};

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);
  private readonly users: User[] = [];

  constructor() {
    void this.initializeUsers();
  }

  private async initializeUsers() {
    const salt = await bcrypt.genSalt();
    void this.users.push(
      {
        userId: 1,
        email: 'john@gmail.com',
        password: await bcrypt.hash('changeme', salt),
      },
      {
        userId: 2,
        email: 'maria@gmail.com',
        password: await bcrypt.hash('guess', salt),
      },
    );
    this.logger.log('Users initialized with hashed passwords');
  }

  findByEmail(email: string): Promise<User | undefined> {
    this.logger.debug(`Looking up user by email: ${email}`);
    return Promise.resolve(this.users.find((user) => user.email === email));
  }
}
