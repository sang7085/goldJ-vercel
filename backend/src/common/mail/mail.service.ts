import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly transporter: nodemailer.Transporter | null;

  constructor(private readonly configService: ConfigService) {
    const host = this.configService.get<string>('SMTP_HOST');
    const port = this.configService.get<string>('SMTP_PORT');
    const user = this.configService.get<string>('SMTP_USER');
    const pass = this.configService.get<string>('SMTP_PASSWORD');

    if (!host || !port || !user || !pass) {
      this.logger.warn(
        'SMTP 환경변수가 설정되지 않았습니다. 메일 발송이 비활성화됩니다. (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS)',
      );
      this.transporter = null;
      return;
    }

    this.transporter = nodemailer.createTransport({
      host,
      port: Number(port),
      secure: this.configService.get<string>('SMTP_SECURE') === 'true',
      auth: {
        user,
        pass,
      },
    });
  }

  async sendPwdResetEmail(to: string, tempPassword: string) {
    if (!this.transporter) {
      this.logger.warn(
        `메일 발송이 비활성화된 상태입니다. (받는 사람: ${to}, 임시 비밀번호: ${tempPassword})`,
      );
      return;
    }

    const from = this.configService.get<string>('MAIL_FROM');
    // this.configService.get<string>('MAIL_FROM') ||
    // this.configService.get<string>('SMTP_USER') ||
    // 'no-reply@example.com';

    const subject = '첫눈애안과 임시 비밀번호 안내';

    const html = `
      <div style="margin:0;padding:0;background:#f4f7fb;font-family:'Pretendard',system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#1f2933;">
        <table width="100%" cellspacing="0" cellpadding="0" border="0" style="padding:32px 0;">
          <tr>
            <td align="center">
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background:#ffffff;border-radius:24px;box-shadow:0 18px 45px rgba(15,23,42,0.08);overflow:hidden;">
                <!-- Header -->
                <tr>
                  <td
                    style="background:linear-gradient(135deg,#3fb5ff,#2bace5);padding:28px 32px 20px 32px;text-align:left;color:#ffffff;"
                  >
                    <div style="font-size:12px;letter-spacing:0.12em;text-transform:uppercase;opacity:0.9;">
                      FIRST EYE CLINIC
                    </div>
                    <div style="font-size:22px;font-weight:700;margin-top:8px;">
                      임시 비밀번호 안내
                    </div>
                  </td>
                </tr>

                <!-- Body -->
                <tr>
                  <td style="padding:28px 32px 24px 32px;text-align:center;">
                    <p style="margin:0 0 12px 0;font-size:15px;line-height:1.6;color:#111827;">
                      안녕하세요, <strong>첫눈애안과</strong>입니다.
                    </p>
                    <p style="margin:0 0 18px 0;font-size:14px;line-height:1.7;color:#4b5563;">
                      요청하신 계정의 임시 비밀번호를 아래와 같이 발급해 드렸습니다.
                      <br />
                      보안을 위해 <strong>로그인 후 즉시 새로운 비밀번호로 변경</strong>해 주세요.
                    </p>

                    <!-- Temp Password Card -->
                    <table
                      width="100%"
                      cellpadding="0"
                      cellspacing="0"
                      border="0"
                      style="margin:16px 0 8px 0;"
                    >
                      <tr>
                        <td
                          style="background:linear-gradient(135deg,#e7f8ff,#f6f7ff);border-radius:20px;padding:18px 20px;"
                        >
                          <div
                            style="display:inline-block;background:#ffffff;border-radius:999px;padding:10px 18px;border:1px solid #cce3ff;font-size:20px;font-weight:700;letter-spacing:0.2em;color:#1e3a8a;"
                          >
                            ${tempPassword}
                          </div>
                        </td>
                      </tr>
                    </table>

                    <!-- Help text -->
                    <p style="margin:16px 0 0 0;font-size:12px;line-height:1.6;color:#9ca3af;text-align:center;">
                      · 이 메일은 임시 비밀번호 발급을 위해 자동 발송되었습니다.
                      <br />
                      · 본인이 요청하지 않은 경우, 즉시 고객센터로 문의해 주세요.
                    </p>
                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td
                    style="padding:16px 32px 20px 32px;border-top:1px solid #e5e7eb;background:#f9fafb;font-size:11px;color:#9ca3af;line-height:1.5;text-align:center;"
                  >
                    <div style="font-weight:600;color:#6b7280;">첫눈애안과의원</div>
                    <div style="margin-top:4px;">
                      본 메일은 발신 전용이며 회신이 불가능합니다.
                    </div>
                    <div style="margin-top:4px;color:#9ca3af;">© 2025 First Eye Clinic. All rights reserved.</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </div>
    `;

    try {
      await this.transporter.sendMail({
        from,
        to,
        subject,
        html,
      });
      this.logger.log(`임시 비밀번호 메일을 발송했습니다. (to=${to})`);
    } catch (error) {
      this.logger.error(
        '임시 비밀번호 메일 발송에 실패했습니다.',
        error as Error,
      );
      throw error;
    }
  }
}
