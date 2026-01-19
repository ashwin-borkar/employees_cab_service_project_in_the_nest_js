import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { DriversModule } from './drivers/drivers.module';
import { CabsModule } from './cabs/cabs.module';
import { RoutesModule } from './routes/routes.module';
import { TripsModule } from './trips/trips.module';
import { AttendanceModule } from './attendance/attendance.module';
import { BillingModule } from './billing/billing.module';
import { NotificationsModule } from './notifications/notifications.module';

@Module({
  imports: [
    // 🔹 Load .env globally
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // 🔹 Database
    PrismaModule,

    // 🔹 Feature modules
    AuthModule,
    UsersModule,
    DriversModule,
    CabsModule,
    RoutesModule,
    TripsModule,
    AttendanceModule,
    BillingModule,
    NotificationsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
