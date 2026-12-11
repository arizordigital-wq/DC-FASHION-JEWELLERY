import express from 'express';
import type {Request, Response, NextFunction} from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import dotenv from 'dotenv';
import {createServer as createViteServer} from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data');
const STORE_CONFIG_PATH = path.join(DATA_DIR, 'store-config.json');
const ENQUIRIES_PATH = path.join(DATA_DIR, 'enquiries.json');
const OWNER_AUTH_PATH = path.join(DATA_DIR, 'owner-auth.json');

const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

interface StoreConfig {
  announcementMessage: string;
  businessHours: string;
  hoursVerified: boolean;
  hoursNote: string;
  whatsappConfirmed: boolean;
  googleReviewsUrl: string;
  instagramUrl: string;
  enabledCategories: string[];
  updatedAt: string;
}

interface EnquiryRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  enquiryType: string;
  productSlug: string;
  productName: string;
  message: string;
  createdAt: string;
  status: 'received';
}

interface OwnerAuthRecord {
  salt: string;
  hash: string;
  createdAt: string;
}

const DEFAULT_CATEGORIES = [
  'bridal-jewellery',
  'ad-diamond-jewellery',
  'earrings',
  'necklace-sets',
  'bangles',
  'rings',
  'party-wear',
  'daily-wear',
];

const DEFAULT_STORE_CONFIG: StoreConfig = {
  announcementMessage: 'Discover Beautiful Jewellery for Every Occasion.',
  businessHours: '10:00 AM to 9:00 PM',
  hoursVerified: false,
  hoursNote: 'Store hours subject to owner verification prior to publishing.',
  whatsappConfirmed: false,
  googleReviewsUrl: '',
  instagramUrl: '',
  enabledCategories: DEFAULT_CATEGORIES,
  updatedAt: new Date().toISOString(),
};

const VALID_ENQUIRY_TYPES = new Set([
  'Jewellery Enquiry',
  'Bridal Collection',
  'Product Information',
  'Store Visit',
  'Other',
]);

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, {recursive: true});
}

async function readJsonFile<T>(filePath: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJsonAtomic(filePath: string, data: unknown): Promise<void> {
  await ensureDataDir();
  const tempPath = `${filePath}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(data, null, 2), 'utf8');
  await fs.rename(tempPath, filePath);
}

function hashPasscode(passcode: string, salt?: string): {salt: string; hash: string} {
  const usedSalt = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, usedSalt, 64).toString('hex');
  return {salt: usedSalt, hash: derived};
}

function verifyPasscodeHash(passcode: string, record: OwnerAuthRecord): boolean {
  const derived = crypto.scryptSync(passcode, record.salt, 64);
  const expected = Buffer.from(record.hash, 'hex');
  if (derived.length !== expected.length) {
    return false;
  }
  return crypto.timingSafeEqual(derived, expected);
}

function constantTimeEquals(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) {
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

function createOwnerToken(): string {
  const exp = Date.now() + 1000 * 60 * 60 * 8; // 8 hours
  const payload = Buffer.from(JSON.stringify({role: 'owner', exp})).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyOwnerToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) {
    return false;
  }
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  if (!constantTimeEquals(sig, expectedSig)) {
    return false;
  }
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'owner' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function isSafeHttpUrl(url: string): boolean {
  if (!url) {
    return true;
  }
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

async function getStoreConfig(): Promise<StoreConfig> {
  const stored = await readJsonFile<Partial<StoreConfig>>(STORE_CONFIG_PATH, {});
  return {
    ...DEFAULT_STORE_CONFIG,
    ...stored,
    enabledCategories: Array.isArray(stored.enabledCategories)
      ? stored.enabledCategories.filter((c) => DEFAULT_CATEGORIES.includes(c))
      : DEFAULT_CATEGORIES,
  };
}

function requireOwnerAuth(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    res.status(401).json({error: 'Owner authentication required.'});
    return;
  }
  const token = header.slice(7).trim();
  if (!verifyOwnerToken(token)) {
    res.status(401).json({error: 'Session expired or invalid. Please sign in again.'});
    return;
  }
  next();
}

async function startServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({limit: '100kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({status: 'ok'});
  });

  app.get('/api/store-config', async (_req: Request, res: Response) => {
    const config = await getStoreConfig();
    res.json(config);
  });

  app.get('/api/owner/status', async (_req: Request, res: Response) => {
    const envPasscode = (process.env.OWNER_ADMIN_PASSCODE || '').trim();
    if (envPasscode.length > 0) {
      res.json({isConfigured: true, mode: 'env'});
      return;
    }
    const authRecord = await readJsonFile<OwnerAuthRecord | null>(OWNER_AUTH_PATH, null);
    res.json({
      isConfigured: Boolean(authRecord && authRecord.hash),
      mode: 'claimed',
    });
  });

  app.post('/api/owner/setup', async (req: Request, res: Response) => {
    const envPasscode = (process.env.OWNER_ADMIN_PASSCODE || '').trim();
    if (envPasscode.length > 0) {
      res.status(409).json({
        error: 'Store passcode is managed by environment configuration.',
      });
      return;
    }
    const existing = await readJsonFile<OwnerAuthRecord | null>(OWNER_AUTH_PATH, null);
    if (existing && existing.hash) {
      res.status(409).json({
        error: 'Owner passcode has already been claimed. Please sign in.',
      });
      return;
    }

    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (passcode.length < 6 || passcode.length > 64) {
      res.status(400).json({
        error: 'Please choose an owner passcode between 6 and 64 characters.',
      });
      return;
    }

    const hashed = hashPasscode(passcode);
    await writeJsonAtomic(OWNER_AUTH_PATH, {
      ...hashed,
      createdAt: new Date().toISOString(),
    });
    const token = createOwnerToken();
    res.status(201).json({token});
  });

  app.post('/api/owner/login', async (req: Request, res: Response) => {
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (!passcode) {
      res.status(400).json({error: 'Passcode is required.'});
      return;
    }

    const envPasscode = (process.env.OWNER_ADMIN_PASSCODE || '').trim();
    if (envPasscode.length > 0) {
      if (!constantTimeEquals(passcode, envPasscode)) {
        res.status(401).json({error: 'Invalid store owner passcode.'});
        return;
      }
      res.json({token: createOwnerToken()});
      return;
    }

    const authRecord = await readJsonFile<OwnerAuthRecord | null>(OWNER_AUTH_PATH, null);
    if (!authRecord || !authRecord.hash) {
      res.status(400).json({error: 'Owner passcode is not set up yet.'});
      return;
    }

    if (!verifyPasscodeHash(passcode, authRecord)) {
      res.status(401).json({error: 'Invalid store owner passcode.'});
      return;
    }

    res.json({token: createOwnerToken()});
  });

  app.patch('/api/store-config', requireOwnerAuth, async (req: Request, res: Response) => {
    const current = await getStoreConfig();

    const announcementMessage =
      req.body?.announcementMessage !== undefined
        ? sanitizeText(req.body.announcementMessage, 140)
        : current.announcementMessage;
    const businessHours =
      req.body?.businessHours !== undefined
        ? sanitizeText(req.body.businessHours, 80)
        : current.businessHours;
    const hoursNote =
      req.body?.hoursNote !== undefined
        ? sanitizeText(req.body.hoursNote, 160)
        : current.hoursNote;
    const hoursVerified =
      typeof req.body?.hoursVerified === 'boolean'
        ? req.body.hoursVerified
        : current.hoursVerified;
    const whatsappConfirmed =
      typeof req.body?.whatsappConfirmed === 'boolean'
        ? req.body.whatsappConfirmed
        : current.whatsappConfirmed;

    const googleReviewsUrl =
      req.body?.googleReviewsUrl !== undefined
        ? sanitizeText(req.body.googleReviewsUrl, 300)
        : current.googleReviewsUrl;
    const instagramUrl =
      req.body?.instagramUrl !== undefined
        ? sanitizeText(req.body.instagramUrl, 300)
        : current.instagramUrl;

    if (!isSafeHttpUrl(googleReviewsUrl) || !isSafeHttpUrl(instagramUrl)) {
      res.status(400).json({error: 'Links must start with https:// or http://.'});
      return;
    }

    if (!announcementMessage || !businessHours) {
      res.status(400).json({
        error: 'Announcement message and business hours cannot be empty.',
      });
      return;
    }

    let enabledCategories = current.enabledCategories;
    if (Array.isArray(req.body?.enabledCategories)) {
      const filtered = req.body.enabledCategories.filter(
        (item: unknown): item is string =>
          typeof item === 'string' && DEFAULT_CATEGORIES.includes(item)
      );
      if (filtered.length === 0) {
        res.status(400).json({error: 'At least one collection category must remain active.'});
        return;
      }
      enabledCategories = Array.from(new Set(filtered));
    }

    const updated: StoreConfig = {
      announcementMessage,
      businessHours,
      hoursVerified,
      hoursNote,
      whatsappConfirmed,
      googleReviewsUrl,
      instagramUrl,
      enabledCategories,
      updatedAt: new Date().toISOString(),
    };

    await writeJsonAtomic(STORE_CONFIG_PATH, updated);
    res.json(updated);
  });

  app.post('/api/enquiries', async (req: Request, res: Response) => {
    const name = sanitizeText(req.body?.name, 80);
    const phoneRaw = sanitizeText(req.body?.phone, 25);
    const email = sanitizeText(req.body?.email, 120);
    const enquiryType = sanitizeText(req.body?.enquiryType, 40);
    const productSlug = sanitizeText(req.body?.productSlug, 80);
    const productName = sanitizeText(req.body?.productName, 120);
    const message = sanitizeText(req.body?.message, 1000);

    if (name.length < 2) {
      res.status(400).json({error: 'Please enter your full name (at least 2 characters).'});
      return;
    }

    const digitsOnly = phoneRaw.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      res.status(400).json({error: 'Please enter a valid 10-digit phone number.'});
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({error: 'Please enter a valid email address or leave it blank.'});
      return;
    }

    if (!VALID_ENQUIRY_TYPES.has(enquiryType)) {
      res.status(400).json({error: 'Please select a valid enquiry type.'});
      return;
    }

    if (message.length < 5) {
      res.status(400).json({error: 'Please provide a brief enquiry message.'});
      return;
    }

    const existing = await readJsonFile<EnquiryRecord[]>(ENQUIRIES_PATH, []);
    const record: EnquiryRecord = {
      id: `DC-ENQ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      name,
      phone: phoneRaw,
      email,
      enquiryType,
      productSlug,
      productName,
      message,
      createdAt: new Date().toISOString(),
      status: 'received',
    };

    const nextList = [record, ...existing].slice(0, 200);
    await writeJsonAtomic(ENQUIRIES_PATH, nextList);

    res.status(201).json({
      enquiry: record,
      message: 'Your enquiry has been received by DC Fashion Jewellery.',
    });
  });

  app.get('/api/enquiries', requireOwnerAuth, async (_req: Request, res: Response) => {
    const existing = await readJsonFile<EnquiryRecord[]>(ENQUIRIES_PATH, []);
    res.json({enquiries: existing});
  });

  app.get('/robots.txt', (req: Request, res: Response) => {
    const origin =
      (process.env.APP_URL || '').trim().replace(/\/$/, '') ||
      `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${origin}/sitemap.xml\n`
    );
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const origin =
      (process.env.APP_URL || '').trim().replace(/\/$/, '') ||
      `${req.protocol}://${req.get('host')}`;
    const staticRoutes = [
      '/',
      '/about',
      '/collections',
      '/collections/bridal-jewellery',
      '/collections/ad-diamond-jewellery',
      '/collections/earrings',
      '/collections/necklace-sets',
      '/collections/bangles',
      '/collections/rings',
      '/collections/party-wear',
      '/collections/daily-wear',
      '/new-arrivals',
      '/gallery',
      '/reviews',
      '/contact',
      '/visit-store',
      '/wishlist',
      '/search',
      '/privacy-policy',
      '/terms-and-conditions',
      '/product/kundan-pearl-bridal-suite',
      '/product/floral-ad-diamond-collar-set',
      '/product/royal-kundan-pearl-jhumkas',
      '/product/layered-bridal-pearl-haar',
      '/product/sculpted-kundan-ad-bangles',
      '/product/solitaire-ad-cocktail-ring-set',
    ];
    const urls = staticRoutes
      .map(
        (route) =>
          `  <url><loc>${origin}${route}</loc><changefreq>weekly</changefreq><priority>${
            route === '/' ? '1.0' : '0.8'
          }</priority></url>`
      )
      .join('\n');

    res
      .type('application/xml')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
      );
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DC Fashion Jewellery server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
