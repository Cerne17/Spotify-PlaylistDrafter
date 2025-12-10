import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, Profile, VerifyCallback } from 'passport-spotify';

@Injectable()
export class SpotifyStrategy extends PassportStrategy(Strategy, 'spotify') {
  constructor() {
    super({
      clientID: process.env.SPOTIFY_CLIENT_ID,
      clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
      callbackURL: process.env.SPOTIFY_CALLBACK_URL,
      scope: [
        'user-read-email',
        'user-read-private',
        'playlist-modify-public', // In order to create playlists
        'playlist-modify-private',
        'user-top-read',
      ],
    });
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    profile: Profile,
    done: VerifyCallback,
  ): Promise<any> {
    const user = { // Temp user object
      spotifyId: profile.id,
      email: profile.emails?.[0]?.value,
      displayName: profile.displayName,
      photo: profile.photos?.[0]?.value,
      accessToken,
      refreshToken, // Storing this to renew the token later
    };
    
    done(null, user); // Passes the user to the next step (Auth Service)
  }
}
