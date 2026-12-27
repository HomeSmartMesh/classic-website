#!/usr/bin/env node
// Consumer smoke check for the real 3D Printing artifact. No engine dependencies
// are needed, so it runs against source builds and future packaged engines.
import assert from 'node:assert/strict';
import {readFile, stat} from 'node:fs/promises';
import path from 'node:path';

const artifact = path.resolve(process.argv[2] ?? 'dist');
const attrs = (tag) => Object.fromEntries(
    [...tag.matchAll(/\s([\w:-]+)="([^"]*)"/g)].map((match) => [match[1], match[2]])
);
const files = new Map();
// The artifact is published below this path.
const BASE = '/classic-website';

async function localFile(url) {
    assert.match(url, /^\/classic-website\/(?:image-previews|blobs)\/[^?#]+$/, `Unexpected asset URL: ${url}`);
    const file = path.resolve(artifact, `.${decodeURIComponent(url.slice(BASE.length))}`);
    const rel = path.relative(artifact, file);
    assert(rel && !rel.startsWith('..') && !path.isAbsolute(rel), `Asset escapes artifact: ${url}`);
    if (!files.has(file)) {
        files.set(file, stat(file));
    }
    const info = await files.get(file);
    assert(info.isFile() && info.size > 0, `Missing or empty asset: ${url}`);
    return {file, bytes: info.size};
}

function candidates(image) {
    assert(image.srcset, `Missing responsive candidates: ${image.alt ?? image.src}`);
    return image.srcset.split(',').map((candidate) => {
        const match = candidate.trim().match(/^(\/classic-website\/image-previews\/[^\s]+\.webp) (\d+)w$/);
        assert(match, `Invalid preview candidate: ${candidate}`);
        return {url: match[1], width: Number(match[2])};
    });
}

async function main() {
    const html = await readFile(path.join(artifact, '3dprinting/index.html'), 'utf8');
    const images = [...html.matchAll(/<img\b[^>]*>/g)].map((match) => attrs(match[0]));
    assert(images.length > 0, '3D Printing page has no images');
    let eager = 0;
    const verified = new Set();
    for (const image of images) {
        assert.match(image.src ?? '', /^\/classic-website\/image-previews\//,
            `3D Printing preview fell back to an original: ${image.src}`);
        assert(Number(image.width) > 0 && Number(image.height) > 0, 'Missing image dimensions');
        assert(image.sizes && image.alt, 'Missing responsive sizes or image description');
        assert.equal(image.decoding, 'async');
        assert(['lazy', 'eager'].includes(image.loading), 'Missing image loading priority');
        if (image.loading === 'eager') eager++;
        const variants = candidates(image);
        assert(variants.some((variant) => variant.url === image.src), 'Fallback src is not a preview candidate');
        for (const variant of variants) {
            assert(variant.width > 0 && variant.width <= 1280, 'Unexpected preview width');
            if (verified.has(variant.url)) continue;
            const {file} = await localFile(variant.url);
            const buffer = await readFile(file);
            assert.equal(buffer.toString('ascii', 0, 4), 'RIFF', `Not WebP: ${file}`);
            assert.equal(buffer.toString('ascii', 8, 12), 'WEBP', `Not WebP: ${file}`);
            verified.add(variant.url);
        }
    }
    assert.equal(eager, 1, 'Expected exactly one eager project-card image');
    assert.equal(images[0].loading, 'eager', 'First card should be eager');

    const gallery = [...html.matchAll(/<a\b[^>]*\bdata-gallery-image="[^"]*"[^>]*>[\s\S]*?<\/a>/g)];
    assert(gallery.length > 0, 'Missing gallery/lightbox anchors');
    const originals = new Map();
    const previews = new Map();
    for (const [anchor] of gallery) {
        const link = attrs(anchor.slice(0, anchor.indexOf('>') + 1));
        assert.match(link.href ?? '', /^\/classic-website\/blobs\//, 'Gallery lightbox must retain original');
        assert(Number(link['data-pswp-width']) > 0 && Number(link['data-pswp-height']) > 0,
            'Missing lightbox dimensions');
        const original = await localFile(link.href);
        originals.set(original.file, original.bytes);
        const tag = anchor.match(/<img\b[^>]*>/)?.[0];
        assert(tag, 'Gallery anchor has no image');
        const image = attrs(tag);
        assert.equal(image.loading, 'lazy', 'Gallery previews should load lazily');
        const variants = candidates(image);
        // Largest available candidate up to 640px, or the smallest for tiny inputs.
        const selected = variants.filter((v) => v.width <= 640).sort((a, b) => b.width - a.width)[0]
            ?? variants.slice().sort((a, b) => a.width - b.width)[0];
        const preview = await localFile(selected.url);
        previews.set(preview.file, preview.bytes);
    }
    const total = (map) => [...map.values()].reduce((sum, bytes) => sum + bytes, 0);
    const originalBytes = total(originals);
    const previewBytes = total(previews);
    assert(previewBytes < 1_000_000, `640px gallery previews exceed the 1 MB budget: ${previewBytes} bytes`);
    assert(previewBytes < originalBytes, 'Previews did not reduce gallery payload');
    console.log(`Image artifact: ${images.length} responsive images, ${verified.size} valid WebP candidates, ${gallery.length} original lightbox links.`);
    console.log(`Gallery at up to 640px: ${previewBytes} preview bytes versus ${originalBytes} original bytes (${(100 * (1 - previewBytes / originalBytes)).toFixed(2)}% reduction).`);
    console.log('Candidate totals are an artifact budget, not initial browser traffic or LCP.');
}

main().catch((error) => {
    console.error(`check-image-previews: ${error.message}`);
    process.exitCode = 1;
});
