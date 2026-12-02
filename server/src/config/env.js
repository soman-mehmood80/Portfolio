import dotenv from 'dotenv';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));

// Load the root .env first, then allow server/.env to override it.
const rootEnv = path.resolve(dir, '../../../.env');
const localEnv = path.resolve(dir, '../../.env');

if (fs.existsSync(rootEnv)) dotenv.config({ path: rootEnv });
if (fs.existsSync(localEnv)) dotenv.config({ path: localEnv, override: true });
