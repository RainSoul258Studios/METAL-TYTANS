# Google OAuth 2.0

## Purpose

Google sign-in establishes identity. It does not create a ZBD wallet or authorize a Bitcoin payout. After authentication, the backend links the external identity to a METAL-TYTANS user record.

## Google Cloud configuration

1. Create or select a Google Cloud project.
2. Configure the OAuth consent screen and test-user/publishing settings.
3. Create an OAuth 2.0 Client ID appropriate for the application.
4. Register the exact authorized redirect URI used by the backend.
5. Keep the client secret in backend environment configuration only.

The callback reported by the current local application error was:

```text
http://localhost:3000/auth/google/callback
```

If the backend uses this callback, add it exactly under **Authorized redirect URIs** in Google Cloud Console. Scheme, host, port and path must match exactly.

## Environment template

```dotenv
GOOGLE_CLIENT_ID=replace-with-client-id
GOOGLE_CLIENT_SECRET=replace-with-client-secret
GOOGLE_CALLBACK_URL=http://localhost:3000/auth/google/callback
APP_SESSION_SECRET=replace-with-long-random-secret
```

The real `.env` file must remain untracked.

## Backend validation

- Validate OAuth state and nonce where applicable.
- Validate token issuer, audience, expiry and signature using a maintained library.
- Resolve users by stable Google subject identifier, not email alone.
- Require explicit, secure account-linking flows.
- Use secure, HttpOnly, SameSite cookies for browser sessions.
- Configure production HTTPS callback URLs separately from localhost.
- Never expose client secrets or session signing keys to frontend code.

## Troubleshooting

An OAuth error showing a `redirect_uri` commonly indicates that the URI sent by the app does not exactly match an authorized redirect URI, or that the OAuth client configuration is incorrect. Compare the full URI from the error with Google Cloud Console.
