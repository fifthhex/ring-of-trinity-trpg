# Third-Party Fonts, Icons, and Dependencies

This file establishes the applicable **license families, official references, and recording rules** for third-party components. A named service is not proof that any particular component is already included in RoT. For each distributed asset, the **actual package, version, file, and included license notice** govern.

## 1. Google Fonts

Google Fonts is a distribution catalog, **not one universal license**. Individual font families may be licensed under SIL Open Font License 1.1 (OFL), Apache License 2.0, Ubuntu Font License, or another license specified for that family. Obtain the applicable license from the specific font's official repository or distributed files.

- Catalog: https://fonts.google.com/
- Open Font License 1.1: https://openfontlicense.org/open-font-license-official-text/
- Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0
- For OFL fonts, preserve required copyright and license notices; check any Reserved Font Names and conditions for distributing modified fonts.
- Record whether the font is bundled in the source repository, embedded in a PDF, loaded from a remote URL, or used only during build. These are distinct cases.

## 2. Font Awesome Free

The official Font Awesome Free repository describes distinct licenses by **component type**:

| Font Awesome Free component | Typical license | Reference |
| --- | --- | --- |
| Packaged SVG and icon JavaScript files | CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/legalcode |
| Web and desktop font files | SIL OFL 1.1 | https://openfontlicense.org/open-font-license-official-text/ |
| Non-font, non-icon code files | MIT | https://opensource.org/license/mit |

Official repository and license notes: https://github.com/FortAwesome/Font-Awesome

Do not confuse Font Awesome Free with **Font Awesome Pro** or paid icon packs. Their use, redistribution, and packaging rights must be checked against the actual commercial terms. Brand icons may also involve separate trademark rights belonging to their respective brand owners.

## 3. Other external components

Third-party JavaScript packages, CSS libraries, image assets, typesetting components, and build dependencies may carry MIT, Apache, BSD, OFL, CC, proprietary, or other licenses. A dependency of an MIT-licensed project does not automatically become MIT licensed. Retain upstream copyright/license notices and check any required distribution of license text or notices.

## 4. Component register

Maintain one entry per **actually used or distributed** component. Do not populate this table with guessed font names, package versions, or asset paths.

| Component and version | Files / path | Source URL | Copyright holder | License | Notice location | Distribution: repo / PDF / print |
| --- | --- | --- | --- | --- | --- | --- |
| marked 16.4.2 | Tool dependency in package.json and package-lock.json; node_modules/marked is Git-ignored | https://registry.npmjs.org/marked/-/marked-16.4.2.tgz | MarkedJS; Christopher Jeffrey; incorporated portions retain their upstream credits | MIT | node_modules/marked/LICENSE.md; retain its complete notices when redistributing the dependency | Tool dependency; package not vendored in repo; no inclusion in PDF or print |
| yaml 2.9.1 | Tool dependency in package.json and package-lock.json; node_modules/yaml is Git-ignored | https://registry.npmjs.org/yaml/-/yaml-2.9.1.tgz | Eemeli Aro | ISC | node_modules/yaml/LICENSE; retain its complete notice when redistributing the dependency | Tool dependency; package not vendored in repo; no inclusion in PDF or print |
| @vivliostyle/cli 11.6.0 (with @vivliostyle/core 2.47.2, @vivliostyle/viewer 2.47.0, mupdf 1.29.0-alpha.0) | Build tool devDependency in package.json and package-lock.json; node_modules/ is Git-ignored | https://registry.npmjs.org/@vivliostyle/cli/-/cli-11.6.0.tgz | Vivliostyle project contributors (github.com/vivliostyle); mupdf: Artifex Software, Inc. | AGPL-3.0 (mupdf: AGPL-3.0-or-later) | node_modules/@vivliostyle/cli/LICENSE and each package's LICENSE; retain complete notices when redistributing | Build tool only; package not vendored in repo; not included in PDF or print |
| BIZ UDMincho 1.06 (Regular, Bold) | Local only: assets/fonts/biz-udmincho/ is Git-ignored and not committed; download the files from the source URL | https://github.com/google/fonts/tree/main/ofl/bizudmincho | The BIZ UDMincho Project Authors | SIL OFL 1.1 | OFL.txt in the source repository and in the local copy; retain it when distributing the font | Repo: not included; obtain the files from the source URL to reproduce the build; PDF and print: embedded only when used as a fallback for body text |
| BIZ UDGothic 1.05 (Regular, Bold) | Local only: assets/fonts/biz-udgothic/ is Git-ignored and not committed; download the files from the source URL | https://github.com/google/fonts/tree/main/ofl/bizudgothic | The BIZ UDGothic Project Authors | SIL OFL 1.1 | OFL.txt in the source repository and in the local copy; retain it when distributing the font | Repo: not included; obtain the files from the source URL to reproduce the build; PDF and print: embedded only when used as a fallback for gothic text |
| Zen Kaku Gothic New 1.002 (Regular, Bold, Black) | Local only: assets/fonts/zen-kaku-gothic-new/ is Git-ignored and not committed; download the files from the source URL | https://github.com/google/fonts/tree/main/ofl/zenkakugothicnew | The Zen Kaku Gothic Project Authors | SIL OFL 1.1 | OFL.txt in the source repository and in the local copy; retain it when distributing the font | Repo: not included; obtain the files from the source URL to reproduce the build; PDF and print: embedded as subsets (headings, tables, code) |
| Noto Serif JP 2.003 (static: Regular, Bold) | Local only: assets/fonts/noto-serif-jp/static/ is Git-ignored and not committed; download the files from the source URL | https://fonts.google.com/specimen/Noto+Serif+JP (static folder of the Download family ZIP); https://github.com/google/fonts/tree/main/ofl/notoserifjp | Google Inc. | SIL OFL 1.1 | OFL.txt in the source repository and in the local copy; retain it when distributing the font | Repo: not included; obtain the files from the source URL to reproduce the build; PDF and print: embedded as subsets (Japanese body text) |
| Source Serif 4 4.004 (static: Regular, SemiBold, Bold) | Local only: assets/fonts/source-serif-4/static/ is Git-ignored and not committed; download the files from the source URL | https://fonts.google.com/specimen/Source+Serif+4 (static folder of the Download family ZIP); https://github.com/google/fonts/tree/main/ofl/sourceserif4 | The Source Serif 4 Project Authors | SIL OFL 1.1 | OFL.txt in the source repository and in the local copy; retain it when distributing the font | Repo: not included; obtain the files from the source URL to reproduce the build; PDF and print: embedded as subsets (ASCII letters, digits, and symbols in body text; folios) |

A component is added to the register when it is added to the project; the empty table above does not mean an asset has been licensed or approved.

## 5. Acceptance rules

1. Identify the exact component, version, and source before copying it into the project.
2. Verify its original license file and copyright holder; do not infer license from the vendor's general marketing page.
3. Preserve license and attribution notices, and record any modification of the component where required.
4. Check separately whether repository redistribution, PDF embedding, printed-book distribution, and public reproducible builds are permitted.
5. If a license requires additional files or notices in the distribution, include them with the relevant deliverable.
6. Do not treat logos, trademarks, proprietary icons, or commissioned art as covered by a general font/icon license.
7. Do not silently substitute an unlicensed asset with a visually similar one. Choose an independently cleared alternative or request a decision.
