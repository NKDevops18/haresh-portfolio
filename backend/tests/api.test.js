import assert from 'node:assert/strict';
import http from 'node:http';
import { after, before, describe, it } from 'node:test';
import { createApp } from '../src/app.js';
import { hasValidImageMagicBytes } from '../src/middleware/upload.js';
import { cleanText, stripMongoOperators } from '../src/utils/sanitize.js';
import { contactSubmitSchema, loginSchema, skillCreateSchema } from '../src/utils/validators.js';

describe('Security & Validation Utilities', () => {
  it('strips MongoDB operator keys recursively', () => {
    const dirty = { email: 'a@b.com', $ne: '', nested: { 'a.b': 1, $gt: 0, safe: 'ok' } };
    const clean = stripMongoOperators(dirty);
    assert.deepEqual(clean, { email: 'a@b.com', nested: { safe: 'ok' } });
  });

  it('sanitizes HTML/script tags from plain text', () => {
    assert.equal(cleanText('Hello <script>alert(1)</script>World'), 'Hello World');
  });

  it('validates image magic bytes accurately', () => {
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
    const jpg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0]);
    const webp = Buffer.from('RIFF\x00\x00\x00\x00WEBP', 'binary');
    const fake = Buffer.from('<?php echo 1; ?>');
    assert.equal(hasValidImageMagicBytes(png), true);
    assert.equal(hasValidImageMagicBytes(jpg), true);
    assert.equal(hasValidImageMagicBytes(webp), true);
    assert.equal(hasValidImageMagicBytes(fake), false);
  });

  it('validates contact, login, and skill schemas', () => {
    assert.equal(
      contactSubmitSchema.safeParse({
        name: 'Haresh',
        email: 'haresh@example.com',
        subject: 'Internship Inquiry',
        message: 'Hello, I would like to connect about an IoT role.',
      }).success,
      true
    );
    assert.equal(contactSubmitSchema.safeParse({ name: 'A', email: 'bad', subject: 'x', message: 'y' }).success, false);
    assert.equal(loginSchema.safeParse({ email: 'admin@test.com', password: 'strongpassword' }).success, true);
    assert.equal(
      skillCreateSchema.safeParse({ name: 'Python', category: 'Technical', detail: 'Scripting', iconKey: 'code' }).success,
      true
    );
  });
});

describe('Express API Security & Routing', () => {
  let server;
  let baseUrl;

  before(() => {
    const app = createApp();
    server = http.createServer(app);
    return new Promise((resolve) => {
      server.listen(0, '127.0.0.1', () => {
        const addr = server.address();
        baseUrl = `http://127.0.0.1:${addr.port}`;
        resolve();
      });
    });
  });

  after(() => new Promise((resolve) => server.close(resolve)));

  it('returns security headers and 503 on /api/health when DB disconnected', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 503);
    assert.ok(res.headers.get('x-content-type-options'), 'nosniff');
    const body = await res.json();
    assert.equal(body.service, 'haresh-j-portfolio-api');
    assert.equal(body.database, 'disconnected');
  });

  it('blocks unauthenticated access to protected admin routes', async () => {
    const checks = [
      ['GET', '/api/auth/me'],
      ['PUT', '/api/profile'],
      ['POST', '/api/skills'],
      ['GET', '/api/contact/messages'],
      ['POST', '/api/upload/portrait'],
    ];
    for (const [method, path] of checks) {
      const res = await fetch(`${baseUrl}${path}`, { method });
      assert.equal(res.status, 401, `${method} ${path} should return 401`);
    }
  });

  it('exposes no public admin registration endpoint', async () => {
    const res = await fetch(`${baseUrl}/api/auth/register`, { method: 'POST' });
    assert.equal(res.status, 404);
  });
});
