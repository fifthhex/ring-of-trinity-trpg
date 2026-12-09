import { parseArgs } from 'node:util';
import { buildProofs } from './build.mjs';

const { values, positionals } = parseArgs({
  options: { debug: { type: 'boolean' } },
  allowPositionals: true,
});

if (positionals.length !== 1 || !/^\d{4}$/.test(positionals[0])) {
  console.error('使い方: node vivliostyle/scripts/build-chapter.mjs 2010 [--debug]');
  process.exitCode = 1;
} else {
  await buildProofs(positionals[0], values);
}
