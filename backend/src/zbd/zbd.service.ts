import { Injectable, ServiceUnavailableException, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

type ZbdSendResponse = { success?: boolean; data?: { id?: string; status?: string }; message?: string };

@Injectable()
export class ZbdService {
  constructor(private readonly config: ConfigService) {}

  publicStatus() {
    const mode = this.config.get<string>('ZBD_MODE', 'sandbox');
    const configured = Boolean(this.config.get<string>('ZBD_API_KEY'));
    return {
      mode,
      configured,
      realPayoutsEnabled: this.config.get<string>('ZBD_REAL_PAYOUTS_ENABLED') === 'true',
      note: 'The public status never exposes credentials. Real payouts remain disabled until authentication, ledger, eligibility and reconciliation are implemented.',
    };
  }

  /**
   * Server-only sandbox adapter. Deliberately not exposed as a public controller route:
   * payout execution must be called only after an authenticated, transactional ledger flow exists.
   */
  async sendSandboxGamertag(input: { gamertag: string; amount: number; description: string }): Promise<ZbdSendResponse> {
    const mode = this.config.get<string>('ZBD_MODE', 'sandbox');
    const apiKey = this.config.get<string>('ZBD_API_KEY');
    if (mode !== 'sandbox') throw new ServiceUnavailableException('Only the ZBD sandbox adapter is enabled in this build.');
    if (!apiKey) throw new ServiceUnavailableException('ZBD sandbox API key is not configured.');
    if (!/^.{2,64}#[0-9]{1,8}$/.test(input.gamertag)) throw new BadRequestException('Invalid ZBD gamertag format.');
    if (!Number.isSafeInteger(input.amount) || input.amount < 1 || input.amount > 10000) {
      throw new BadRequestException('Sandbox transfer amount must be an integer between 1 and 10000 sats.');
    }
    const response = await fetch('https://sandbox.api.zbdpay.com/v0/gamertag/send', {
      method: 'POST',
      headers: { apikey: apiKey, 'content-type': 'application/json' },
      body: JSON.stringify({
        gamertag: input.gamertag,
        amount: String(input.amount),
        description: input.description.slice(0, 120),
      }),
      signal: AbortSignal.timeout(12000),
    });
    const payload = await response.json().catch(() => ({})) as ZbdSendResponse;
    if (!response.ok) throw new ServiceUnavailableException(payload.message ?? 'ZBD sandbox request failed.');
    return payload;
  }
}
