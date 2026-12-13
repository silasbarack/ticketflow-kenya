import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import { EmailService } from '../src/email/email.service';

const USAGE = `Email every active user the advance notice of the revised policies.

Usage:
  npm run send-policy-notice -- [--effective-date "13 January 2027"] [--notice-date "13 December 2026"]
                                [--preview <file.html>] [--to <email>] [--send] [--skip <n>]

Without --send nothing is emailed: it prints how many users would receive the
notice (a dry run). --preview writes the email's HTML to a file.
--to sends one copy to that address only (a test), --send emails every active
user. --skip resumes a bulk run after the first n recipients. Delivery uses
RESEND_API_KEY or SMTP_* exactly like the backend; FRONTEND_URL sets the links.
`;

function parseArgs(argv: string[]) {
  const args: Record<string, string> = {};
  for (let i = 0; i < argv.length; i++) {
    const key = argv[i];
    if (key === '--help' || key === '-h' || key === '--send') args[key.replace(/^-+/, '')] = 'true';
    else if (key.startsWith('--') && argv[i + 1] !== undefined && !argv[i + 1].startsWith('--')) args[key.slice(2)] = argv[++i];
    else fail(`Unexpected or incomplete argument: ${key}`);
  }
  return args;
}

function fail(message: string): never {
  console.error(`Error: ${message}\n\n${USAGE}`);
  process.exit(1);
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) return console.log(USAGE);

  const effectiveDate = args['effective-date'] || '13 January 2027';
  const noticeDate = args['notice-date'] || '13 December 2026';
  const siteUrl = (process.env.FRONTEND_URL || 'https://ticketflow-frontend-w47s.onrender.com').split(',')[0].trim();
  const skip = args.skip ? parseInt(args.skip, 10) : 0;
  if (Number.isNaN(skip) || skip < 0) fail('--skip must be a whole number.');

  const email = new EmailService(new ConfigService(process.env));
  const base = { effectiveDate, noticeDate, siteUrl };

  if (args.preview) {
    const message = email.buildPolicyUpdateEmail({ ...base, to: 'preview@example.com', firstName: 'Wanjiku' });
    fs.writeFileSync(args.preview, message.html);
    console.log(`Preview written to ${args.preview}\nSubject: ${message.subject}`);
    if (!args.to && !args.send) return;
  }

  if ((args.to || args.send) && !email.isConfigured()) fail('Email is not configured: set RESEND_API_KEY or SMTP_HOST.');

  const prisma = new PrismaClient();
  try {
    if (args.to) {
      const user = await prisma.user.findUnique({ where: { email: args.to }, select: { firstName: true } });
      await email.sendPolicyUpdateEmail({ ...base, to: args.to, firstName: user?.firstName || '' });
      console.log(`Test notice sent to ${args.to}.`);
      return;
    }

    const users = await prisma.user.findMany({
      where: { isActive: true },
      select: { email: true, firstName: true },
      orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
    });

    if (!args.send) {
      console.log(`Dry run: ${users.length} active users would receive "${effectiveDate}" notice. Add --send to email them.`);
      return;
    }

    let sent = 0;
    const failed: string[] = [];
    for (let i = skip; i < users.length; i++) {
      const user = users[i];
      try {
        await email.sendPolicyUpdateEmail({ ...base, to: user.email, firstName: user.firstName });
        sent++;
        console.log(`[${i + 1}/${users.length}] sent`);
      } catch (error: any) {
        failed.push(user.email);
        console.error(`[${i + 1}/${users.length}] failed: ${error?.message}`);
      }
      await sleep(600); // stays under Resend's default 2 requests per second
    }
    console.log(`Done: ${sent} sent, ${failed.length} failed.`);
    if (failed.length) {
      console.log('Failed addresses (retry each with --to):');
      failed.forEach((f) => console.log(`  ${f}`));
      process.exitCode = 1;
    }
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
