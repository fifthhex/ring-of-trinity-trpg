import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const chapterDirectory = 'proofs/ja/rulebook';

export function createConfig(chapterNumber, { debug = process.env.VIVLIOSTYLE_DEBUG === '1' } = {}) {
  if (chapterNumber !== undefined && !/^\d{4}$/.test(chapterNumber)) {
    throw new Error('章番号は4桁で指定してください。例 2010');
  }

  const chapters = readdirSync(new URL(`../${chapterDirectory}/`, import.meta.url), {
    withFileTypes: true,
  })
    .filter((file) => file.isFile() && file.name.endsWith('.md'))
    .map((file) => file.name)
    .sort();
  const entry = chapterNumber === undefined
    ? chapters
    : chapters.filter((name) => name.startsWith(`${chapterNumber}_`));

  if (entry.length === 0) {
    throw new Error(chapterNumber === undefined
      ? 'PDFに変換する原稿がありません。'
      : `章番号 ${chapterNumber} の原稿がありません。`);
  }
  if (chapterNumber !== undefined && entry.length > 1) {
    throw new Error(`章番号 ${chapterNumber} に複数の原稿が該当します。`);
  }

  const name = chapterNumber === undefined ? 'ring-of-trinity-ja' : entry[0].slice(0, -3);
  const buildName = debug ? `${name}-debug` : name;
  const theme = ['./vivliostyle/css/style.css'];
  if (debug) theme.push('./vivliostyle/css/debug.css');

  return {
    title: 'リング・オブ・トリニティTRPG',
    language: 'ja',
    size: 'JIS-B5',
    entryContext: '.',
    entry: entry.map((file) => `${chapterDirectory}/${file}`),
    theme,
    // Keep CSS imports beside style.css in the Vivliostyle workspace.
    copyAsset: {
      fileExtensions: [],
      includes: [
        'vivliostyle/css/*.css',
        'assets/fonts/**/*.{ttf,otf,woff,woff2}',
        `${chapterDirectory}/**/*.{css,css.map,png,jpg,jpeg,svg,gif,webp,apng,ttf,otf,woff,woff2}`,
      ],
    },
    workspaceDir: `.vivliostyle/${buildName}`,
    output: `dist/${buildName}.pdf`,
  };
}

export default createConfig();
