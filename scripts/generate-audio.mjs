import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const DATA_FILES = [
  'src/data/legacyExercises.ts',
  'src/data/expandedExercises.ts',
  'src/data/bookExercises.ts',
  'src/data/variationExercises.ts',
];

const OUT_DIR = path.resolve('public/audio');
const MALE_VOICE = process.env.GOOGLE_TTS_MALE_VOICE || 'th-TH-Chirp3-HD-Achird';
const FEMALE_VOICE = process.env.GOOGLE_TTS_FEMALE_VOICE || 'th-TH-Chirp3-HD-Achernar';
const parsedRate = Number(process.env.GOOGLE_TTS_RATE || '0.9');
const SPEAKING_RATE = Number.isFinite(parsedRate) && parsedRate > 0 ? parsedRate : 0.9;

const args = new Set(process.argv.slice(2));
const DRY_RUN = args.has('--dry-run');
const FORCE = args.has('--force');

function loadExercisesFromTs(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const cleaned = raw
    .replace(/^import\s+type\s+.*?;?\s*$/gm, '')
    .replace(/export\s+const\s+\w+\s*:\s*Exercise\[\]\s*=/g, 'module.exports =');
  const sandbox = { module: { exports: [] } };
  vm.runInNewContext(cleaned, sandbox);
  return sandbox.module.exports;
}

function getFullThaiSentence(ex) {
  if (ex.mode === 'tiles') {
    return ex.answer.map((t) => t.th).join('');
  }
  if (ex.mode === 'blank') {
    return [...ex.sentenceBefore, ex.correctChoice, ...ex.sentenceAfter]
      .map((t) => t.th)
      .join('');
  }
  const correctOpt = ex.options.find((o) => o.isCorrect) || ex.options[0];
  return correctOpt.tokens.map((t) => t.th).join('');
}

function pickVoiceForExercise(ex, text) {
  const speaker = (ex.speaker || '').toLowerCase();
  if (
    speaker.includes('female') ||
    speaker.includes('chǎn') ||
    speaker.includes('khá') ||
    speaker.includes('khà') ||
    text.includes('ฉัน') ||
    text.endsWith('คะ') ||
    text.endsWith('ค่ะ')
  ) {
    return FEMALE_VOICE;
  }
  return MALE_VOICE;
}

async function synthesizeToMp3(text, voiceName, apiKey) {
  const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      input: { text },
      voice: {
        languageCode: 'th-TH',
        name: voiceName,
      },
      audioConfig: {
        audioEncoding: 'MP3',
        speakingRate: SPEAKING_RATE,
      },
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Google TTS API error (${res.status}): ${body}`);
  }

  const data = await res.json();
  if (!data.audioContent) {
    throw new Error('Google TTS API response missing audioContent');
  }
  return Buffer.from(data.audioContent, 'base64');
}

function hasNonEmptyFile(filePath) {
  return fs.existsSync(filePath) && fs.statSync(filePath).size > 0;
}

async function main() {
  const exercises = DATA_FILES.flatMap(loadExercisesFromTs);
  console.log(`Loaded ${exercises.length} exercises.`);

  if (!DRY_RUN && !process.env.GOOGLE_TTS_API_KEY) {
    console.error('Error: GOOGLE_TTS_API_KEY environment variable is not set.');
    console.error('PowerShell example:');
    console.error('  $env:GOOGLE_TTS_API_KEY="YOUR_KEY"; node scripts/generate-audio.mjs');
    process.exit(1);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });

  let generated = 0;
  let skipped = 0;

  for (const ex of exercises) {
    const outPath = path.join(OUT_DIR, `${ex.id}.mp3`);
    if (!FORCE && hasNonEmptyFile(outPath)) {
      skipped += 1;
      continue;
    }

    const text = getFullThaiSentence(ex);
    const voiceName = pickVoiceForExercise(ex, text);
    if (DRY_RUN) {
      console.log(`[dry-run] ${ex.id} (${voiceName}) -> "${text}"`);
      generated += 1;
      continue;
    }

    const mp3 = await synthesizeToMp3(text, voiceName, process.env.GOOGLE_TTS_API_KEY);
    fs.writeFileSync(outPath, mp3);
    generated += 1;
    console.log(`[ok] ${ex.id}.mp3 (${voiceName}) -> ${text}`);
  }

  console.log(
    DRY_RUN
      ? `Dry run complete: ${generated} would be generated, ${skipped} already exist.`
      : `Done: ${generated} generated, ${skipped} skipped.`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
