import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { WorkspacesModule } from './modules/workspaces/workspaces.module';
import { WhatsappModule } from './modules/whatsapp/whatsapp.module';
import { InboxModule } from './modules/inbox/inbox.module';
import { TemplatesModule } from './modules/templates/templates.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WhatsappAccount } from './modules/whatsapp/entities/whatsapp-account.entity';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    AuthModule,
    UsersModule,
    WorkspacesModule,
    WhatsappModule,
    InboxModule,
    TemplatesModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'sqljs',
      autoSave: true,
      location: 'db.sqlite',
      entities: [WhatsappAccount],
      synchronize: true,
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
