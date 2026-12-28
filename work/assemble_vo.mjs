// Assemble Episode 1 & Episode 2 master voice.wav (-14 LUFS), segments.json, and words_tl.json
// Uses Remotion's bundled ffmpeg only to decode & loudnorm each character track to 48kHz mono PCM16 WAV,
// then slices, applies sample-accurate 12ms fade-in / 30ms fade-out (zero clicks), and stitches directly in Node.
import {execFileSync} from 'child_process';
import fs from 'fs';
import path from 'path';

const root = process.cwd();
const ffmpeg = path.join(root, 'node_modules', '@remotion', 'compositor-win32-x64-msvc', 'ffmpeg.exe');
const SR = 48000;

const EP1 = {
  id: 'ep1',
  files: {
    N: path.join(root, 'public/ep1/vo/narator1.MP3'),
    H: path.join(root, 'public/ep1/vo/hotaru1.MP3'),
    G: path.join(root, 'public/ep1/vo/gin1.MP3'),
  },
  // [srcKey, startSec, endSec, gapAfterSec, scene, speaker, text]
  plan: [
    ['N', 0.00, 13.68, 0.65, 'sc01', 'narator', 'Bayangkan kamu mencintai seseorang yang sudah menemanimu sejak kecil. Tapi ada satu aturan yang tak boleh kamu langgar. Sekali saja kamu menyentuhnya, dia akan menghilang selamanya.'],
    ['N', 13.85, 32.35, 0.35, 'sc02', 'narator', 'Semua bermula ketika seorang gadis kecil bernama Hotaru menghabiskan liburan musim panas di rumah kakeknya. Suatu hari, ia memasuki hutan yang dipercaya sebagai tempat tinggal para roh. Namun, karena terlalu jauh berjalan, Hotaru tersesat dan tak tahu cara pulang.'],
    ['H', 0.00, 3.20, 0.40, 'sc02', 'hotaru', 'Kakek? Ada orang di sini?'],
    ['N', 32.65, 40.05, 0.55, 'sc02', 'narator', 'Di tengah ketakutannya, muncul seorang pemuda misterius bertopeng rubah putih. Namanya Gin.'],
    ['H', 3.40, 6.90, 0.25, 'sc03', 'hotaru', 'Akhirnya ada orang! Tolong aku!'],
    ['G', 0.00, 3.05, 0.30, 'sc03', 'gin', 'Hei, berhenti! Jangan sentuh aku.'],
    ['H', 7.05, 10.20, 0.30, 'sc03', 'hotaru', 'Kenapa? Aku cuma mau minta tolong.'],
    ['G', 3.45, 9.08, 0.45, 'sc03', 'gin', 'Aku tidak boleh disentuh manusia. Kalau itu terjadi, aku akan menghilang.'],
    ['N', 40.35, 57.28, 0.60, 'sc03', 'narator', 'Hotaru mengira Gin adalah roh penghuni hutan. Namun, kenyataannya lebih aneh. Gin adalah manusia yang sejak bayi ditinggalkan di hutan. Ia tetap hidup berkat sihir para roh, tetapi sihir itu akan lenyap jika ia disentuh manusia.'],
    ['N', 57.40, 66.70, 0.35, 'sc04', 'narator', 'Sejak hari itu, Hotaru selalu kembali ke hutan untuk menemui Gin. Mereka menjelajahi hutan, bermain, dan tertawa bersama.'],
    ['H', 10.35, 13.15, 0.25, 'sc04', 'hotaru', 'Gin! Besok aku datang lagi, ya!'],
    ['G', 9.25, 12.28, 0.25, 'sc04', 'gin', 'Kalau kamu tidak tersesat lagi.'],
    ['H', 13.25, 15.85, 0.40, 'sc04', 'hotaru', 'Ih, aku sudah hafal jalannya!'],
    ['N', 66.85, 74.74, 0.35, 'sc04', 'narator', 'Meski tak bisa bersentuhan, Hotaru bahagia berada di dekatnya. Namun, liburan musim panas akhirnya berakhir.'],
    ['H', 15.95, 19.48, 0.30, 'sc04', 'hotaru', 'Aku pasti kembali tahun depan. Tunggu aku, ya.'],
    ['G', 12.55, 14.75, 0.65, 'sc04', 'gin', 'Iya. Aku tunggu.'],
    ['N', 74.95, 98.42, 0.35, 'sc05', 'narator', 'Tahun demi tahun berlalu. Hotaru tumbuh menjadi remaja, sementara Gin tetap terlihat sama. Setiap musim panas, mereka selalu bertemu. Tanpa disadari, perasaan Hotaru mulai berubah. Ia tak lagi menganggap Gin sekadar teman bermain. Ia mulai merindukannya, memikirkannya, dan ingin berada di sisinya lebih lama.'],
    ['H', 19.65, 25.05, 0.30, 'sc05', 'hotaru_seragam', 'Aneh, ya. Setiap mau pulang, aku sudah ingin bertemu kamu lagi.'],
    ['G', 15.00, 19.15, 0.45, 'sc05', 'gin', 'Kalau begitu, datanglah lagi. Aku selalu di sini.'],
    ['N', 98.55, 108.42, 0.60, 'sc05', 'narator', 'Namun, semakin besar perasaannya, semakin menyakitkan kenyataan yang harus ia terima. Mereka tak pernah bisa bersentuhan.'],
    ['N', 108.55, 118.20, 0.35, 'sc06', 'narator', 'Untuk menghindari sentuhan, mereka menggunakan seutas kain ketika berjalan bersama. Sederhana bagi orang lain, tetapi sangat berarti bagi mereka.'],
    ['H', 25.30, 28.65, 0.30, 'sc06', 'hotaru_seragam', 'Andai saja aku bisa menggenggam tanganmu.'],
    ['G', 19.35, 21.62, 0.40, 'sc06', 'gin', 'Kita masih bisa berjalan bersama, kan?'],
    ['N', 118.38, 127.75, 0.65, 'sc06', 'narator', 'Hotaru ingin memeluknya seperti pasangan pada umumnya. Namun, satu sentuhan saja bisa merenggut Gin dari hidupnya selamanya.'],
    ['N', 127.85, 149.00, 0.40, 'sc07', 'narator', 'Hingga suatu malam, Gin mengajak Hotaru menghadiri festival para roh. Mereka tertawa, berjalan bersama, dan untuk sesaat melupakan batasan di antara mereka. Namun, sebuah kejadian kecil akan mengubah segalanya. Tanpa mereka sadari, malam itu adalah malam terakhir mereka bersama.'],
    ['H', 28.90, 31.37, 0.30, 'sc07', 'hotaru_remaja', 'Malam ini indah banget, Gin.'],
    ['G', 21.90, 24.68, 1.00, 'sc07', 'gin_yukata', 'Iya. Aku senang kamu datang.'],
  ],
};

const EP2 = {
  id: 'ep2',
  files: {
    N: path.join(root, 'public/ep2/vo/narator2.mp3'),
    H: path.join(root, 'public/ep2/vo/hotaru2.mp3'),
    G: path.join(root, 'public/ep2/vo/gin2.mp3'),
  },
  plan: [
    ['N', 0.00, 13.40, 0.65, 'sc01', 'narator', 'Setelah bertahun-tahun menahan diri untuk tidak menyentuh orang yang dicintainya, Hotaru akhirnya bisa memeluk Gin. Namun, ia hanya punya beberapa detik sebelum Gin menghilang selamanya.'],
    ['N', 13.75, 25.38, 0.35, 'sc02', 'narator', 'Malam itu, Hotaru mengenakan yukata dan pergi bersama Gin menuju festival para roh. Di bawah cahaya lentera, mereka menikmati malam yang terasa seperti kencan pertama mereka.'],
    ['H', 0.00, 3.40, 0.25, 'sc02', 'hotaru_remaja', 'Aku senang sekali bisa datang ke sini sama kamu.'],
    ['G', 0.00, 3.65, 0.40, 'sc02', 'gin_yukata', 'Aku juga. Ayo, masih banyak yang belum kita lihat.'],
    ['N', 25.55, 31.40, 0.55, 'sc02', 'narator', 'Hotaru merasa sangat bahagia. Ia bahkan berharap malam itu tak akan pernah berakhir.'],
    ['N', 31.60, 48.30, 0.25, 'sc03', 'narator', 'Namun, saat mereka berjalan, seorang anak kecil tiba-tiba tersandung. Tanpa berpikir panjang, Gin mengulurkan tangannya untuk menolong anak itu. Ia mengira anak tersebut salah satu roh penghuni hutan. Tetapi ia salah. Anak itu adalah manusia.'],
    ['G', 3.75, 4.62, 0.40, 'sc03', 'gin_yukata', 'Hati-hati!'],
    ['N', 48.50, 55.80, 0.35, 'sc03', 'narator', 'Untuk pertama kalinya, Gin menyentuh manusia. Seketika, tubuhnya mulai memancarkan cahaya.'],
    ['H', 3.60, 4.58, 0.55, 'sc03', 'hotaru_remaja', 'Gin...?'],
    ['N', 55.95, 67.42, 0.35, 'sc04', 'narator', 'Hotaru terdiam. Ia tahu apa yang sedang terjadi. Sihir yang selama ini mempertahankan kehidupan Gin mulai menghilang. Tubuh Gin perlahan berubah menjadi butiran cahaya.'],
    ['H', 4.66, 7.38, 0.30, 'sc04', 'hotaru_remaja', 'Tidak... Gin, jangan pergi.'],
    ['G', 4.82, 6.58, 0.45, 'sc04', 'gin_yukata', 'Hotaru, dengarkan aku.'],
    ['N', 67.55, 75.85, 0.65, 'sc04', 'narator', 'Tak ada yang bisa menghentikannya. Tak ada cara untuk menyelamatkannya. Dan waktu yang mereka miliki hanya tinggal beberapa detik.'],
    ['N', 76.00, 88.70, 0.40, 'sc05', 'narator', 'Namun, di tengah semua itu, Gin justru tersenyum. Ia membuka kedua tangannya untuk Hotaru. Kini, tak ada lagi alasan untuk menjaga jarak. Tak ada lagi larangan untuk bersentuhan.'],
    ['G', 6.74, 8.20, 0.25, 'sc05', 'gin_yukata', 'Kemarilah, Hotaru.'],
    ['H', 7.42, 8.75, 0.35, 'sc05', 'hotaru_remaja', 'Gin!'],
    ['N', 88.85, 95.50, 0.35, 'sc05', 'narator', 'Hotaru berlari dan memeluknya sekuat tenaga. Pelukan yang selama bertahun-tahun hanya bisa ia bayangkan.'],
    ['G', 8.38, 11.15, 0.45, 'sc05', 'gin_yukata', 'Akhirnya... aku bisa memelukmu.'],
    ['N', 95.65, 100.15, 0.70, 'sc05', 'narator', 'Untuk pertama kalinya, mereka merasakan kehangatan satu sama lain.'],
    ['N', 100.38, 109.32, 0.45, 'sc06', 'narator', 'Namun, pelukan itu tak berlangsung lama. Tubuh Gin perlahan menghilang menjadi cahaya, meninggalkan Hotaru sendirian di tengah hutan.'],
    ['H', 8.95, 11.20, 0.50, 'sc06', 'hotaru_remaja', 'Gin... terima kasih.'],
    ['N', 109.48, 119.32, 0.70, 'sc06', 'narator', 'Tak ada lagi tangan yang bisa ia genggam. Tak ada lagi musim panas yang bisa mereka habiskan bersama. Dan tak ada lagi janji untuk bertemu tahun depan.'],
    ['N', 119.55, 134.19, 0.55, 'sc07', 'narator', 'Terkadang, cinta tidak harus berakhir dengan memiliki. Gin dan Hotaru menghabiskan bertahun-tahun untuk menghindari sebuah sentuhan. Dan pada akhirnya, satu-satunya pelukan mereka justru menjadi sebuah perpisahan.'],
    ['H', 11.45, 13.01, 1.50, 'sc07', 'hotaru_remaja', 'Selamat tinggal, Gin.'],
  ],
};

/** Read raw PCM16 mono samples from a WAV file by locating the 'data' chunk */
function readWavPcm16(wavPath) {
  const buf = fs.readFileSync(wavPath);
  let off = 12;
  while (off + 8 <= buf.length) {
    const id = buf.toString('ascii', off, off + 4);
    const sz = buf.readUInt32LE(off + 4);
    if (id === 'data') {
      const n = Math.floor(sz / 2);
      const out = new Int16Array(n);
      for (let i = 0; i < n; i++) out[i] = buf.readInt16LE(off + 8 + i * 2);
      return out;
    }
    off += 8 + sz + (sz % 2);
  }
  throw new Error('No data chunk in ' + wavPath);
}

/** Write Int16Array mono 48kHz PCM WAV */
function writeWavPcm16(wavPath, samples) {
  const dataBytes = samples.length * 2;
  const buf = Buffer.alloc(44 + dataBytes);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataBytes, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(1, 22); // mono
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataBytes, 40);
  for (let i = 0; i < samples.length; i++) buf.writeInt16LE(samples[i], 44 + i * 2);
  fs.writeFileSync(wavPath, buf);
}

function buildEpisode(ep) {
  const outDir = path.join(root, 'public', ep.id);
  const tmpDir = path.join(root, 'work', `vo_tmp_${ep.id}`);
  fs.mkdirSync(outDir, {recursive: true});
  fs.mkdirSync(tmpDir, {recursive: true});

  // Decode + loudnorm (-14 LUFS) each character track to 48kHz mono PCM16 WAV
  const tracks = {};
  for (const [k, src] of Object.entries(ep.files)) {
    const dst = path.join(tmpDir, `norm_${k}.wav`);
    execFileSync(ffmpeg, [
      '-y', '-loglevel', 'error', '-i', src,
      '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11',
      '-ar', String(SR), '-ac', '1', '-c:a', 'pcm_s16le', dst,
    ]);
    tracks[k] = readWavPcm16(dst);
  }

  const chunks = [];
  const segments = [];
  const wordsTl = [];

  // 0.25s clean lead-in silence
  const leadN = Math.round(0.25 * SR);
  chunks.push(new Int16Array(leadN));
  let sampleCursor = leadN;

  const fadeInN = Math.round(0.012 * SR);  // 12 ms (>= 4 ms)
  const fadeOutN = Math.round(0.030 * SR); // 30 ms (>= 25 ms)

  ep.plan.forEach(([k, s0, s1, gap, scene, speaker, text], idx) => {
    const src = tracks[k];
    const i0 = Math.max(0, Math.min(src.length, Math.round(s0 * SR)));
    const i1 = Math.max(i0 + 1, Math.min(src.length, Math.round(s1 * SR)));
    const len = i1 - i0;
    const seg = new Int16Array(len);
    for (let i = 0; i < len; i++) {
      let g = 1;
      if (i < fadeInN) g = i / fadeInN;
      if (i >= len - fadeOutN) g = Math.min(g, (len - 1 - i) / fadeOutN);
      seg[i] = Math.round(src[i0 + i] * g);
    }

    const start = +(sampleCursor / SR).toFixed(3);
    const actualDur = len / SR;
    const end = +((sampleCursor + len) / SR).toFixed(3);
    segments.push({id: idx + 1, scene, speaker, start, end, dur: +actualDur.toFixed(3), text});

    // Distribute word timings proportionally by character weight inside [start, end]
    const tokens = text.split(/\s+/).filter(Boolean);
    const weights = tokens.map((w) => Math.max(2, w.replace(/[^a-zA-Z0-9]/g, '').length) + (/[.,!?]$/.test(w) ? 2.5 : 0));
    const sumW = weights.reduce((a, b) => a + b, 0);
    let wc = start + 0.04;
    const usable = Math.max(0.1, actualDur - 0.08);
    tokens.forEach((w, ti) => {
      const wd = (weights[ti] / sumW) * usable;
      wordsTl.push({w, s: +wc.toFixed(3), e: +(wc + wd).toFixed(3), spk: speaker, sc: scene});
      wc += wd;
    });

    chunks.push(seg);
    sampleCursor += len;

    if (gap > 0) {
      const gapN = Math.round(gap * SR);
      chunks.push(new Int16Array(gapN));
      sampleCursor += gapN;
    }
  });

  // Concatenate all Int16 chunks
  const full = new Int16Array(sampleCursor);
  let pos = 0;
  for (const ch of chunks) {
    full.set(ch, pos);
    pos += ch.length;
  }

  const outWav = path.join(outDir, 'voice.wav');
  writeWavPcm16(outWav, full);
  fs.writeFileSync(path.join(outDir, 'segments.json'), JSON.stringify({episode: ep.id, duration: +(sampleCursor / SR).toFixed(3), segments}, null, 2));
  fs.writeFileSync(path.join(outDir, 'words_tl.json'), JSON.stringify(wordsTl, null, 2));
  fs.rmSync(tmpDir, {recursive: true, force: true});

  console.log(`${ep.id}: wrote ${outWav} (${(sampleCursor / SR).toFixed(2)}s, ${segments.length} segments, ${wordsTl.length} words)`);
}

buildEpisode(EP1);
buildEpisode(EP2);
