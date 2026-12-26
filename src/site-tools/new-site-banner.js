// Puts a banner that links to the new website on top of every page of a finished build:
//   node src/site-tools/new-site-banner.js dist
// Run it before the forwarding pages are written: they are never seen and need no banner.
import {readFileSync, readdirSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

export const NEW_SITE = 'https://homesmartmesh.github.io/smart-home-projects/';

// The page layout of the engine. A page without it is a standalone file, such as a demo.
const LAYOUT = /<div class="appbar-nav_content-footer"[^>]*>/;

// The menus on phones have a fixed place below the 54 px header of the engine, so they move
// down by the height of the banner. Link previews hide the header, and the banner with it.
const STYLE = `<style>
.new-site-banner{--banner-height:48px;flex:none;box-sizing:border-box;height:var(--banner-height);padding:0 12px;display:flex;align-items:center;justify-content:center;gap:14px;background:#0b5cad;color:#fff;font-size:16px;line-height:1.2}
.new-site-banner a{flex:none;padding:7px 14px;border-radius:6px;background:#fff;color:#0b4a8a;font-weight:600;text-decoration:none}
.new-site-banner a:hover{background:#dcebfa}
.new-site-banner a:focus-visible{outline:3px solid #fff;outline-offset:2px}
html[data-preview-mode="true"] .new-site-banner{display:none}
@media only screen and (max-width:700px){
.new-site-banner{font-size:15px}
#mobile-nav,#toc-nav-div,#mobile-nav-backdrop{top:102px !important}
}
</style>`;

const BANNER = `<div class="new-site-banner" role="region" aria-label="New website"><span>This is the old website.</span><a href="${NEW_SITE}">Go to the new website</a></div>`;

export function addBanner(root) {
    const without = [];
    let pages = 0;
    for (const name of readdirSync(root, {recursive: true}).filter((f) => f.endsWith('.html'))) {
        const file = path.join(root, name);
        const html = readFileSync(file, 'utf8');
        if (html.includes('class="new-site-banner"')) throw new Error(`${name} already has the banner.`);
        if (!LAYOUT.test(html)) { without.push(name); continue; }
        writeFileSync(file, html.replace('</head>', () => `${STYLE}</head>`).replace(LAYOUT, (layout) => layout + BANNER));
        pages += 1;
    }
    if (!pages) throw new Error('No page has the layout of the engine, so the banner is nowhere.');
    return {pages, without};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const {pages, without} = addBanner(path.resolve(process.argv[2] ?? 'dist'));
    console.log(`Banner added to ${pages} pages.${without.length ? ` Standalone files without it: ${without.join(', ')}` : ''}`);
}
