import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { User } from './user/user.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mongodb',
      url: 'mongodb://127.0.0.1:27017/nestdb',
      synchronize: true,
      entities: [User], // supprimer useUnifiedTopology
    }),
    UserModule,
  ],
})
export class AppModule {}
