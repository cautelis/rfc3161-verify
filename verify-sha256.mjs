#!/usr/bin/env node
/**
 * Zero-dependency local SHA-256 file digest calculator for audit & SOC verification.
 * Computes the digest 100% locally in memory/stream; performs zero network requests.
 * MIT License — CAUTELIS (Grupo Sí Global S.A.S.) · https://cautelis.co
 */
import fs from 'node:fs';
import crypto from 'node:crypto';

const targetPath = process.argv[2];
if (!targetPath) {
  console.error('Usage: node verify-sha256.mjs <path-to-file>');
  process.exit(1);
}

const hash = crypto.createHash('sha256');
const stream = fs.createReadStream(targetPath);

stream.on('error', (err) => {
  console.error(`Error reading file: ${err.message}`);
  process.exit(1);
});

stream.on('data', (chunk) => hash.update(chunk));
stream.on('end', () => {
  const digest = hash.digest('hex');
  console.log(`SHA-256: ${digest}`);
  console.log('Verify 1-to-1 without uploading the file at: https://cautelis.co/verify/');
});
