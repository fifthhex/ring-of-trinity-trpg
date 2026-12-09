import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { build } from '@vivliostyle/cli';
import { createConfig, projectRoot } from '../vivliostyle.config.mjs';

export async function buildProofs(chapterNumber, options) {
  const configData = createConfig(chapterNumber, options);
  // Reuse an installed Chrome on Windows when available.
  const chrome = [process.env.ProgramFiles, process.env['ProgramFiles(x86)']]
    .filter(Boolean)
    .map((directory) => join(directory, 'Google', 'Chrome', 'Application', 'chrome.exe'))
    .find((file) => existsSync(file));

  await build({ cwd: projectRoot, configData, executableBrowser: chrome });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { values } = parseArgs({ options: { debug: { type: 'boolean' } } });
  await buildProofs(undefined, values);
}
