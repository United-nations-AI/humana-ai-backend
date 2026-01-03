import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { createClient } from '@supabase/supabase-js';

import configuration from 'src/config/configuration';
import * as K from 'src/common/constants';

@Injectable()
export class SupabaseJwtStrategy extends PassportStrategy(
  Strategy,
  'supabase-jwt',
) {
  private supabaseAdmin = createClient(
    configuration().supabase.url as string,
    configuration().supabase.serviceRoleKey as string,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    },
  );

  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKeyProvider: (_req, rawJwt, done) => {
        // Supabase signs JWTs — we don’t validate signature locally
        done(null, rawJwt);
      },
      passReqToCallback: true,
    });
  }

  async validate(_req: any, payload: any) {
    const token = _req.headers.authorization?.split(' ')[1];

    if (!token) {
      throw new UnauthorizedException(K.ERROR_CODES.NO_AUTH_TOKEN);
    }

    const {
      data: { user },
      error,
    } = await this.supabaseAdmin.auth.getUser(token);

    if (error || !user) {
      throw new UnauthorizedException(K.ERROR_CODES.INVALID_ACCESS_TOKEN);
    }

    return user;
  }
}
