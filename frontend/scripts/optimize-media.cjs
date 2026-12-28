// Regenerate versioned derivatives without modifying original media.
// Requires ffmpeg (FFMPEG_PATH can select a binary) and the Sharp dependency.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const sharp = require('sharp');
const root = path.resolve(__dirname, '..');
const output = path.join(root, 'public/media');
fs.mkdirSync(output, { recursive: true });
const manifest = {};
function save(name, extension, buffer) {
  const hash = crypto.createHash('sha256').update(buffer).digest('hex').slice(0, 12);
  const filename = `${name}.${hash}.${extension}`;
  fs.writeFileSync(path.join(output, filename), buffer);
  manifest[name] = `/media/${filename}`;
}
(async () => {
  for (const [name, width] of [['jarvis_poster', 1280], ['splash_left', 600], ['splash_right', 600], ['bg-pattern', 1600]]) {
    save(name, 'webp', await sharp(path.join(root, `public/images/${name}.png`)).resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toBuffer());
  }
  const ffmpeg = process.env.FFMPEG_PATH || 'ffmpeg';
  const source = path.join(root, 'public/videos/kdh_promo.mp4');
  const poster = execFileSync(ffmpeg, ['-v', 'error', '-ss', '1', '-i', source, '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', '-']);
  save('hero-poster', 'webp', await sharp(poster).resize({ width: 1280 }).webp({ quality: 78 }).toBuffer());
  const temporary = path.join(output, 'hero-background.tmp.mp4');
  execFileSync(ffmpeg, ['-v', 'error', '-y', '-i', source, '-an', '-vf', 'scale=1280:-2,fps=24', '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', temporary]);
  save('hero-background', 'mp4', fs.readFileSync(temporary));
  fs.unlinkSync(temporary);
  const logo = await sharp(path.join(root, 'public/images/kdh_logo.svg')).resize(32, 32).png().toBuffer();
  const header = Buffer.alloc(22); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4); header[6] = 32; header[7] = 32; header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12); header.writeUInt32LE(logo.length, 14); header.writeUInt32LE(22, 18);
  fs.writeFileSync(path.join(root, 'public/favicon.ico'), Buffer.concat([header, logo]));
  fs.writeFileSync(path.join(root, 'data/media.json'), JSON.stringify(manifest, null, 2) + '\n');
  fs.writeFileSync(path.join(root, 'styles/media.scss'), Object.entries(manifest).filter(([, url]) => url.endsWith('.webp')).map(([name, url]) => `$media-${name}: '${url}';`).join('\n') + '\n');
  console.log(manifest);
})().catch(error => { console.error(error); process.exitCode = 1; });
