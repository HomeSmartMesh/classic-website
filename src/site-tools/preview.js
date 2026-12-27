// Builds the site with the engine of the deployment and serves it like GitHub Pages.
//   npm run preview                build, serve on http://localhost:4330/classic-website/, rebuild on changes
//   npm run preview -- --port 80   another port
//   npm run preview -- --once      no rebuilds
// The engine checkout is ../../MicroWebStacks/astro-huge-doc or the variable MD_RENDER_ENGINE.
import {execFileSync, spawn} from 'node:child_process';
import {createReadStream, existsSync, readFileSync, renameSync, rmSync, watch} from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {brokenLinks} from './check-links.js';
import {writeForwards} from './forwards.js';
import {addBanner} from './new-site-banner.js';
import {BASE, SITE, pagesResolver} from './pages-path.js';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const OUT = path.join(ROOT, '.tmp/preview');
const ENGINE = path.resolve(process.env.MD_RENDER_ENGINE ?? path.join(ROOT, '../../MicroWebStacks/astro-huge-doc'));
const TYPES = {html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', mjs: 'text/javascript; charset=utf-8',
    json: 'application/json; charset=utf-8', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif',
    glb: 'model/gltf-binary', pdf: 'application/pdf', zip: 'application/zip', mp4: 'video/mp4', woff2: 'font/woff2', ico: 'image/x-icon'};
const option = (name) => (process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : undefined);
const port = Number(option('--port') ?? 4330);

function checkEngine() {
    if (!existsSync(path.join(ENGINE, 'bin/md-render.js'))) throw new Error(`No engine in ${ENGINE}. See README.md.`);
    const wanted = readFileSync(path.join(ROOT, '.github/workflows/deploy.yml'), 'utf8').match(/ref: ([0-9a-f]{40})/)[1];
    const git = (...args) => execFileSync('git', ['-C', ENGINE, ...args], {encoding: 'utf8'}).trim();
    if (git('rev-parse', 'HEAD') !== wanted || git('status', '--porcelain', '--untracked-files=no')) {
        console.warn(`Warning: the engine checkout differs from the deployed commit ${wanted.slice(0, 7)}. Pages can look different online.`);
    }
}

function build() {
    const next = path.join(OUT, 'next');
    rmSync(next, {recursive: true, force: true});
    const started = Date.now();
    console.log('Building...');
    return new Promise((done) => {
        let log = '';
        const child = spawn(process.execPath, [path.join(ENGINE, 'bin/md-render.js'), 'build', '--workspace', ROOT, '--out-dir', next,
            '--site', `${SITE}/`, '--base', BASE], {cwd: ROOT, env: {...process.env, ASTRO_TELEMETRY_DISABLED: '1'}});
        child.stdout.on('data', (d) => { log += d; });
        child.stderr.on('data', (d) => { log += d; });
        child.on('close', (code) => {
            if (code) {
                console.error(`${log.slice(-3000)}\nBuild failed. The last good version stays online.`);
                return done(false);
            }
            try { addBanner(next); writeForwards(next); } catch (error) { console.error(`${error.message} The last good version stays online.`); return done(false); }
            const site = path.join(OUT, 'site');
            rmSync(site, {recursive: true, force: true, maxRetries: 10, retryDelay: 200});
            renameSync(next, site);
            resolve = pagesResolver(site);
            const {pages, broken} = brokenLinks(site);
            for (const {page, address} of broken) console.warn(`broken: ${page} -> ${address}`);
            console.log(`Ready after ${Math.round((Date.now() - started) / 1000)} s: ${pages} pages, ${broken.length} broken links. http://localhost:${port}${BASE}`);
            done(true);
        });
    });
}

let resolve = () => null;
const server = http.createServer((request, response) => {
    const {pathname, search} = new URL(request.url, 'http://localhost');
    if (pathname === '/') return response.writeHead(302, {Location: BASE}).end();
    const hit = resolve(pathname);
    if (hit?.redirect) return response.writeHead(301, {Location: hit.redirect + search}).end();
    const file = hit?.file ?? path.join(OUT, 'site/404.html');
    if (!existsSync(file)) return response.writeHead(503, {'Content-Type': 'text/plain', 'Retry-After': '5'}).end('The first build is running. Reload in a minute.');
    response.writeHead(hit ? 200 : 404, {'Content-Type': TYPES[path.extname(file).slice(1).toLowerCase()] ?? 'application/octet-stream', 'Cache-Control': 'no-store'});
    if (request.method === 'HEAD') return response.end();
    createReadStream(file).on('error', () => response.destroy()).pipe(response);
});

checkEngine();
server.on('error', (error) => { console.error(error.message); process.exit(1); });
server.listen(port, '127.0.0.1');
let busy = true, again = false, timer;
const run = async () => {
    busy = true;
    do { again = false; await build(); } while (again);
    busy = false;
};
if (!process.argv.includes('--once')) {
    const changed = () => {
        clearTimeout(timer);
        timer = setTimeout(() => { if (busy) again = true; else run(); }, 1500);
    };
    for (const folder of ['content', 'public']) {
        watch(path.join(ROOT, folder), {recursive: true}, (_, name) => { if (name !== 'menu.json') changed(); }); // the engine writes menu.json
    }
    watch(path.join(ROOT, 'forwards.json'), changed);
}
run();
