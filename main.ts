import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

interface PostsManifest {
  posts: unknown;
}

function resolvePaths(): { sourceFile: string; targetDir: string; targetFile: string } {
  const botRoot = process.env.MAKEFUN_BOT_DIR ?? '/bot';
  const outRoot = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  return {
    sourceFile: resolve(botRoot, 'POSTS.json'),
    targetDir: resolve(outRoot),
    targetFile: resolve(outRoot, 'POSTS.json'),
  };
}

const STATUS_URL_PATTERN = /^https?:\/\/(?:(?:www|mobile)\.)?(?:x|twitter)\.com\/(?:[^/\s]+\/status|i\/web\/status)\/(\d+)/i;

function validateManifest(rawText: string): void {
  const parsed = JSON.parse(rawText) as PostsManifest;
  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.posts)) {
    throw new Error('POSTS.json must contain a top-level "posts" array.');
  }
  if (parsed.posts.length < 1 || parsed.posts.length > 15) {
    throw new Error(`POSTS.json must list 1 to 15 posts (found ${parsed.posts.length}).`);
  }
  const seenIds = new Set<string>();
  for (const item of parsed.posts) {
    if (typeof item !== 'string' || item.trim().length === 0) {
      throw new Error('Every entry in POSTS.json "posts" must be a non-empty URL string.');
    }
    const match = STATUS_URL_PATTERN.exec(item.trim());
    if (!match) {
      throw new Error(`Invalid X post URL in POSTS.json: ${item}`);
    }
    if (seenIds.has(match[1])) {
      throw new Error(`Duplicate X status ID in POSTS.json: ${match[1]}`);
    }
    seenIds.add(match[1]);
  }
}

function main(): void {
  const { sourceFile, targetDir, targetFile } = resolvePaths();
  const rawBytes = readFileSync(sourceFile);
  validateManifest(rawBytes.toString('utf8'));
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(targetFile, rawBytes);
}

try {
  main();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Failed to stage POSTS.json: ${message}`);
  process.exit(1);
}
