// Checks every internal link, picture and file address of a built site.
//   node src/site-tools/check-links.js dist
import {readFileSync, readdirSync} from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {pagesResolver} from './pages-path.js';

const SITE = 'https://homesmartmesh.github.io';
// Other repositories that publish below the same address.
const SIBLINGS = ['/web_three_interface/', '/smart-home-projects/'];
const unescape = (s) => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

function addresses(html) {
    const text = html.replace(/<script\b[\s\S]*?<\/script>/g, '').replace(/<!--[\s\S]*?-->/g, '');
    const found = [...text.matchAll(/<[^>]*?\s(?:href|src|xlink:href|poster)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map((m) => m[1] ?? m[2]);
    for (const m of text.matchAll(/\ssrcset="([^"]*)"/g)) found.push(...m[1].split(',').map((c) => c.trim().split(/\s+/)[0]));
    const refresh = text.match(/http-equiv="refresh"[^>]*url=([^"]+)"/i);
    if (refresh) found.push(refresh[1]);
    return new Set(found.filter(Boolean).map(unescape));
}

/** Returns [{page, address}] for everything that would answer 404 on GitHub Pages. */
export function brokenLinks(root) {
    const resolve = pagesResolver(root);
    const broken = [];
    const files = readdirSync(root, {recursive: true}).filter((f) => f.endsWith('.html'));
    for (const file of files) {
        const page = `/${file.split(path.sep).join('/').replace(/index\.html$/, '')}`;
        for (const address of addresses(readFileSync(path.join(root, file), 'utf8'))) {
            let url;
            try { url = new URL(address, SITE + page); } catch { broken.push({page, address}); continue; }
            if (url.origin === SITE && !SIBLINGS.some((s) => url.pathname.startsWith(s)) && !resolve(url.pathname)) broken.push({page, address});
        }
    }
    return {pages: files.length, broken};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const {pages, broken} = brokenLinks(path.resolve(process.argv[2] ?? 'dist'));
    for (const {page, address} of broken) console.error(`${page} -> ${address}`);
    console.log(`${pages} pages checked, ${broken.length} broken internal links.`);
    if (broken.length || !pages) process.exitCode = 1;
}
