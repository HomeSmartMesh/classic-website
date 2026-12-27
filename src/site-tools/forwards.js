// Writes a small forwarding page for every address in forwards.json, written there without /classic-website, because GitHub Pages
// has no redirects. Run it on a finished build:
//   node src/site-tools/forwards.js dist
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {BASE, SITE, pagesResolver} from './pages-path.js';

export function writeForwards(root) {
    const table = JSON.parse(readFileSync(fileURLToPath(new URL('../../forwards.json', import.meta.url)), 'utf8'));
    const resolve = pagesResolver(root);
    for (const [from, target] of Object.entries(table)) {
        if (!/^\/([\w.-]+\/)+$/.test(from) || !/^\/([\w.-]+\/)+$/.test(target)) throw new Error(`Write ${from} and ${target} with a slash at both ends.`);
        const to = BASE + target.slice(1);
        if (!resolve(to)?.file) throw new Error(`${from} forwards to ${to}, which does not exist.`);
        const file = path.join(root, from, 'index.html');
        if (existsSync(file)) throw new Error(`${from} is still a page. Remove it from forwards.json.`);
        mkdirSync(path.dirname(file), {recursive: true});
        // The script keeps the part after #, the refresh works without scripts.
        writeFileSync(file, `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved</title>
<link rel="canonical" href="${SITE}${to}"><meta name="robots" content="noindex">
<script>location.replace("${to}" + location.hash)</script><meta http-equiv="refresh" content="0; url=${to}"></head>
<body><p>This page moved to <a href="${to}">${to}</a>.</p></body></html>
`);
    }
    return Object.keys(table).length;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    console.log(`${writeForwards(path.resolve(process.argv[2] ?? 'dist'))} forwarding pages written.`);
}
