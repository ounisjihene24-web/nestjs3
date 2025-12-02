import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { User } from './user.entity';
import { UpdateUserDto } from './dto/update-user.dto';
import { ObjectId } from 'mongodb';

@Injectable()
export class UserService {
  private logger = new Logger(UserService.name);

  constructor(
    @InjectRepository(User)
    private readonly repo: MongoRepository<User>,
  ) {}

  // Créer un utilisateur
  async create(data: any) {
    const user = this.repo.create({
      email: data.email,
      password: data.password,
      active: false,
    });
    this.logger.log(`Creating user ${data.email}`);
    return this.repo.save(user);
  }

  // Récupérer tous les utilisateurs
  findAll() {
    return this.repo.find();
  }

  // Récupérer un utilisateur par ID
  findOneById(id: string) {
    return this.repo.findOne(id); // TypeORM convertit automatiquement en ObjectId
  }

  // Récupérer un utilisateur par email
  findOneByEmail(email: string) {
    return this.repo.findOne({ where: { email } });
  }

  // Récupérer tous les utilisateurs actifs
  findActive() {
    return this.repo.find({ where: { active: true } });
  }

  // Mettre à jour un utilisateur
  async update(id: string, dto: UpdateUserDto) {
    const user = await this.findOneById(id);
    if (!user) return { message: 'User not found' };

    await this.repo.update(id, dto); // id en string suffit
    return this.findOneById(id);
  }

  // Supprimer un utilisateur
  async remove(id: string) {
    const user = await this.findOneById(id);
    if (!user) return { message: 'User not found' };

    return this.repo.delete(id); // id en string suffit
  }

  // Activer un utilisateur
  async activate(email: string, password: string) {
    const user = await this.findOneByEmail(email);
    if (!user) return { message: 'User not found' };
    if (user.password !== password) return { message: 'Incorrect password' };

    await this.repo.update(user.id.toHexString(), { active: true });
    return this.findOneById(user.id.toHexString());
  }
}
