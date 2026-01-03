import { HttpStatus, Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  constructor() {}

  getHealthStatus() {
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Server is healthy',
      data: {},
    };
  }
}
