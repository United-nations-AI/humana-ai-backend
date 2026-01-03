import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class HumanaAIAuthGuard extends AuthGuard('supabase-jwt') {}
