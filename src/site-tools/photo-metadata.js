// Finds and removes private metadata (location, camera, thumbnails, embedded videos) in
// published pictures. The picture data itself is copied byte for byte.
//   node src/site-tools/photo-metadata.js          list the files that carry metadata
//   node src/site-tools/photo-metadata.js --strip  remove it
// Kept on purpose: the colour profile and the orientation, so pictures look the same.
import {execFileSync} from 'node:child_process';
import {readFileSync, writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

function orientation(tiff) {
    const le = tiff.toString('latin1', 0, 2) === 'II';
    const u16 = (o) => (le ? tiff.readUInt16LE(o) : tiff.readUInt16BE(o));
    const u32 = (o) => (le ? tiff.readUInt32LE(o) : tiff.readUInt32BE(o));
    try {
        const ifd = u32(4);
        for (let i = 0; i < u16(ifd); i++) {
            const entry = ifd + 2 + i * 12;
            if (u16(entry) === 0x0112) return u16(entry + 8);
        }
    } catch { /* damaged metadata has no orientation */ }
    return 1;
}

// The smallest valid EXIF block: one entry, the orientation.
function orientationOnly(value) {
    const b = Buffer.alloc(26);
    b.write('MM', 0, 'latin1');
    b.writeUInt16BE(42, 2);
    b.writeUInt32BE(8, 4);
    b.writeUInt16BE(1, 8);
    b.writeUInt16BE(0x0112, 10);
    b.writeUInt16BE(3, 12);
    b.writeUInt32BE(1, 14);
    b.writeUInt16BE(value, 18);
    return b;
}

const keptExif = (tiff) => {
    const value = orientation(tiff);
    return value >= 2 && value <= 8 ? orientationOnly(value) : null;
};

function jpeg(data) {
    const out = [data.subarray(0, 2)];
    let at = 2;
    while (at < data.length) {
        if (data[at] !== 0xff) throw new Error('unexpected JPEG structure');
        const marker = data[at + 1];
        if (marker === 0xff) { at++; continue; }
        if (marker === 0xd9) {
            out.push(data.subarray(at, at + 2)); // whatever follows is a preview or a video
            return Buffer.concat(out);
        }
        const end = at + 2 + data.readUInt16BE(at + 2);
        const body = data.subarray(at + 4, end);
        if (marker === 0xda) {
            let next = end;
            while (next < data.length && !(data[next] === 0xff && data[next + 1] !== 0 && !(data[next + 1] >= 0xd0 && data[next + 1] <= 0xd7))) next++;
            out.push(data.subarray(at, next));
            at = next;
            continue;
        }
        const name = body.toString('latin1', 0, 14);
        if (marker === 0xe1 && name.startsWith('Exif\0\0')) {
            const exif = keptExif(body.subarray(6));
            if (exif) {
                const head = Buffer.from([0xff, 0xe1, 0, 0]);
                head.writeUInt16BE(2 + 6 + exif.length, 2);
                out.push(head, Buffer.from('Exif\0\0', 'latin1'), exif);
            }
        } else if (marker === 0xe0 || marker === 0xee || (marker === 0xe2 && name.startsWith('ICC_PROFILE'))
            || !(marker >= 0xe0 && marker <= 0xef || marker === 0xfe)) {
            out.push(data.subarray(at, end));
        }
        at = end;
    }
    throw new Error('JPEG without an end');
}

function webp(data) {
    const chunks = [];
    for (let at = 12; at + 8 <= data.length;) {
        const size = data.readUInt32LE(at + 4);
        const end = at + 8 + size + (size % 2);
        chunks.push({type: data.toString('latin1', at, at + 4), body: data.subarray(at + 8, at + 8 + size), raw: data.subarray(at, end)});
        at = end;
    }
    const exifChunk = chunks.find((c) => c.type === 'EXIF');
    let exif = null;
    if (exifChunk) {
        const skip = exifChunk.body.toString('latin1', 0, 4) === 'Exif' ? 6 : 0;
        exif = keptExif(exifChunk.body.subarray(skip));
    }
    const out = [];
    for (const c of chunks) {
        if (c.type === 'XMP ') continue;
        if (c.type === 'EXIF') {
            if (!exif) continue;
            const head = Buffer.alloc(8);
            head.write('EXIF', 0, 'latin1');
            head.writeUInt32LE(exif.length, 4);
            out.push(head, exif);
        } else if (c.type === 'VP8X') {
            const raw = Buffer.from(c.raw);
            raw[8] &= exif ? ~0x04 : ~0x0c; // flags: 0x04 XMP, 0x08 EXIF
            out.push(raw);
        } else out.push(c.raw);
    }
    const body = Buffer.concat(out);
    const head = Buffer.from(data.subarray(0, 12));
    head.writeUInt32LE(body.length + 4, 4);
    return Buffer.concat([head, body]);
}

function png(data) {
    const out = [data.subarray(0, 8)];
    for (let at = 8; at < data.length;) {
        const end = at + 12 + data.readUInt32BE(at);
        const type = data.toString('latin1', at + 4, at + 8);
        if (!['eXIf', 'tEXt', 'zTXt', 'iTXt', 'tIME'].includes(type)) out.push(data.subarray(at, end));
        at = end;
        if (type === 'IEND') break;
    }
    return Buffer.concat(out);
}

/** Returns the picture without private metadata, or the same buffer when it is clean. */
export function strip(data) {
    let clean = data;
    if (data[0] === 0xff && data[1] === 0xd8) clean = jpeg(data);
    else if (data.toString('latin1', 0, 4) === 'RIFF' && data.toString('latin1', 8, 12) === 'WEBP') clean = webp(data);
    else if (data.toString('latin1', 1, 4) === 'PNG') clean = png(data);
    return clean.equals(data) ? data : clean;
}

/** Pictures below content/ and public/ that Git tracks or would add. */
export function pictures() {
    return execFileSync('git', ['ls-files', '-z', '-c', '-o', '--exclude-standard', 'content', 'public'], {encoding: 'utf8', maxBuffer: 1 << 26})
        .split('\0').filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const found = [];
    for (const file of pictures()) {
        const data = readFileSync(file);
        let clean;
        try { clean = strip(data); } catch (error) { throw new Error(`${file}: ${error.message}`); }
        if (clean === data) continue;
        found.push(file);
        if (process.argv.includes('--strip')) writeFileSync(file, clean);
    }
    if (process.argv.includes('--strip')) console.log(`${found.length} pictures cleaned.`);
    else if (found.length) {
        console.error(`${found.length} pictures carry metadata. Run npm run photos:strip.\n${found.map((f) => `  ${f}`).join('\n')}`);
        process.exitCode = 1;
    } else console.log('No picture carries private metadata.');
}
