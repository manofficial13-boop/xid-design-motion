#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT_DIR = path.resolve(__dirname, "..");
const ENV_PATH = path.join(ROOT_DIR, ".env");
const SCRIPT_PATH = path.join(ROOT_DIR, "script.txt");
const AUDIO_OUT_PATH = path.join(ROOT_DIR, "public", "audio", "voiceover.mp3");
const SUBTITLES_OUT_PATH = path.join(ROOT_DIR, "src", "data", "subtitles.json");
const MODEL_ID = "eleven_multilingual_v2";
const FPS = 30;
const BUFFER_FRAMES = 24;

/**
 * Lightweight zero-dependency .env parser.
 * Does not overwrite variables already set in process.env.
 */
function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return;
  }

  const raw = fs.readFileSync(filePath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }

    const eqIndex = trimmed.indexOf("=");
    if (eqIndex <= 0) {
      continue;
    }

    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (key && process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

/**
 * Merge ElevenLabs character-level alignment arrays into word-level timestamps:
 * [{ word: string, start: number, end: number }]
 */
function alignmentToWords(alignment) {
  if (
    !alignment ||
    !Array.isArray(alignment.characters) ||
    !Array.isArray(alignment.character_start_times_seconds) ||
    !Array.isArray(alignment.character_end_times_seconds)
  ) {
    throw new Error(
      "Response ElevenLabs tidak menyertakan objek alignment karakter yang valid."
    );
  }

  const chars = alignment.characters;
  const starts = alignment.character_start_times_seconds;
  const ends = alignment.character_end_times_seconds;
  const count = Math.min(chars.length, starts.length, ends.length);

  const words = [];
  let currentWord = "";
  let currentStart = null;
  let currentEnd = null;

  const flushWord = () => {
    const cleaned = currentWord.trim();
    if (cleaned.length > 0 && currentStart !== null && currentEnd !== null) {
      words.push({
        word: cleaned,
        start: Number(currentStart.toFixed(3)),
        end: Number(Math.max(currentStart, currentEnd).toFixed(3)),
      });
    }
    currentWord = "";
    currentStart = null;
    currentEnd = null;
  };

  for (let i = 0; i < count; i++) {
    const ch = String(chars[i] ?? "");
    const startSec = Number(starts[i]);
    const endSec = Number(ends[i]);

    if (/\s/.test(ch)) {
      flushWord();
      continue;
    }

    if (currentWord.length === 0) {
      currentStart = Number.isFinite(startSec) ? startSec : 0;
    }
    currentWord += ch;
    currentEnd = Number.isFinite(endSec)
      ? endSec
      : Number.isFinite(startSec)
        ? startSec
        : currentEnd ?? 0;
  }

  flushWord();
  return words;
}

async function main() {
  loadEnvFile(ENV_PATH);

  const apiKey = process.env.ELEVENLABS_API_KEY;
  const voiceId = process.env.ELEVENLABS_VOICE_ID;

  if (!apiKey || !voiceId) {
    console.error(
      "Error: ELEVENLABS_API_KEY dan ELEVENLABS_VOICE_ID wajib diisi di file .env"
    );
    console.error("Salin .env.example menjadi .env lalu masukkan kredensial Anda.");
    process.exit(1);
  }

  if (!fs.existsSync(SCRIPT_PATH)) {
    console.error(`Error: File naskah tidak ditemukan di ${SCRIPT_PATH}`);
    process.exit(1);
  }

  const text = fs.readFileSync(SCRIPT_PATH, "utf8").trim();
  if (!text) {
    console.error("Error: script.txt kosong. Isi naskah terlebih dahulu.");
    process.exit(1);
  }

  const endpoint = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(
    voiceId
  )}/with-timestamps`;

  console.log(`[Xid Voice] Memanggil ElevenLabs (${MODEL_ID})...`);
  console.log(`[Xid Voice] Panjang naskah: ${text.length} karakter`);

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "xi-api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      text,
      model_id: MODEL_ID,
      voice_settings: {
        stability: 0.55,
        similarity_boost: 0.78,
        style: 0.15,
        use_speaker_boost: true,
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    console.error(
      `Error ElevenLabs API (${response.status} ${response.statusText}):\n${errText}`
    );
    process.exit(1);
  }

  const payload = await response.json();

  if (!payload.audio_base64) {
    console.error("Error: Field audio_base64 tidak ditemukan pada response ElevenLabs.");
    process.exit(1);
  }

  const alignment = payload.alignment || payload.normalized_alignment;
  const words = alignmentToWords(alignment);

  fs.mkdirSync(path.dirname(AUDIO_OUT_PATH), { recursive: true });
  fs.mkdirSync(path.dirname(SUBTITLES_OUT_PATH), { recursive: true });

  const audioBuffer = Buffer.from(payload.audio_base64, "base64");
  fs.writeFileSync(AUDIO_OUT_PATH, audioBuffer);
  fs.writeFileSync(SUBTITLES_OUT_PATH, JSON.stringify(words, null, 2) + "\n", "utf8");

  const lastEnd = words.length > 0 ? words[words.length - 1].end : 0;
  const totalFrames = Math.ceil(lastEnd * FPS) + BUFFER_FRAMES;

  console.log(`[Xid Voice] Audio tersimpan   : ${path.relative(ROOT_DIR, AUDIO_OUT_PATH)}`);
  console.log(
    `[Xid Voice] Subtitle tersimpan: ${path.relative(ROOT_DIR, SUBTITLES_OUT_PATH)}`
  );
  console.log(
    `[Xid Voice] Total kata: ${words.length} | Durasi VO: ${lastEnd.toFixed(
      2
    )}s | Estimasi render: ${totalFrames} frames @ ${FPS}fps`
  );
}

main().catch((err) => {
  console.error("[Xid Voice] Gagal menghasilkan voiceover:", err.message || err);
  process.exit(1);
});
