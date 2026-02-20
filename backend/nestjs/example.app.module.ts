import { Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { ProfilesModule } from './profiles/profiles.module'
import { GuestbookModule } from './guestbook/guestbook.module'

@Module({
  imports: [ProfilesModule, GuestbookModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
