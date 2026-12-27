// Resolves an address the way GitHub Pages does: exact upper and lower case, index.html
// for folders, a redirect when the slash after a folder is missing, .html may be left out.
import {readdirSync, statSync} from 'node:fs';
import path from 'node:path';

export const SITE = 'https://homesmartmesh.github.io';
// The site is published below this path, because the new website has the root of the domain.
export const BASE = '/classic-website/';

export function pagesResolver(root) {
    const listings = new Map();
    const has = (dir, name) => {
        if (!listings.has(dir)) {
            let names = [];
            try { names = readdirSync(dir); } catch { /* not a folder */ }
            listings.set(dir, new Set(names));
        }
        return listings.get(dir).has(name);
    };
    /** Returns {file}, {redirect} or null for a 404. */
    return (pathname) => {
        let parts;
        if (!pathname.startsWith(BASE)) return null;
        try { parts = decodeURIComponent(pathname.slice(BASE.length)).split('/').filter(Boolean); } catch { return null; }
        if (parts.some((p) => p === '..' || p === '.' || p.includes('\\'))) return null;
        let at = root;
        for (const [i, part] of parts.entries()) {
            if (!has(at, part)) {
                const html = i === parts.length - 1 && !pathname.endsWith('/') && has(at, `${part}.html`);
                return html ? {file: path.join(at, `${part}.html`)} : null;
            }
            at = path.join(at, part);
        }
        if (!statSync(at).isDirectory()) return pathname.endsWith('/') ? null : {file: at};
        if (!has(at, 'index.html')) return null;
        return pathname.endsWith('/') || !parts.length ? {file: path.join(at, 'index.html')} : {redirect: `${pathname}/`};
    };
}
