import { execFile } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

export type VideoInfo = {
  framerate: number;
  lengthSeconds: number;
};

export async function concatenateVideos(
  outputPath: string,
  ...inputPaths: string[]
): Promise<void> {
  if (inputPaths.length === 0) {
    throw new Error('concatenateVideos requires at least one input file');
  }

  const dir = await mkdtemp(join(tmpdir(), 'learn-dutch-concat-'));
  const listPath = join(dir, 'inputs.txt');

  try {
    const list = inputPaths
      .map((path) => `file '${path.replaceAll("'", "'\\''")}'`)
      .join('\n');
    await writeFile(listPath, list, 'utf8');

    await execFileAsync('ffmpeg', [
      '-y',
      '-f',
      'concat',
      '-safe',
      '0',
      '-i',
      listPath,
      '-c',
      'copy',
      outputPath,
    ]);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

export async function getVideoInfo(filePath: string): Promise<VideoInfo> {
  const { stdout } = await execFileAsync('ffprobe', [
    '-v',
    'error',
    '-select_streams',
    'v:0',
    '-show_entries',
    'stream=r_frame_rate,avg_frame_rate',
    '-show_entries',
    'format=duration',
    '-of',
    'json',
    filePath,
  ]);

  const data = JSON.parse(stdout) as {
    streams?: Array<{ r_frame_rate?: string; avg_frame_rate?: string }>;
    format?: { duration?: string };
  };

  const stream = data.streams?.[0];
  const framerate = parseFrameRate(stream?.r_frame_rate) ?? parseFrameRate(stream?.avg_frame_rate);
  const lengthSeconds = Number(data.format?.duration);

  if (framerate === undefined || !Number.isFinite(lengthSeconds)) {
    throw new Error(`Could not read framerate and length from ${filePath}`);
  }

  return { framerate, lengthSeconds };
}

function parseFrameRate(value: string | undefined): number | undefined {
  if (!value || value === '0/0') {
    return undefined;
  }

  const [numerator, denominator = '1'] = value.split('/');
  const parsed = Number(numerator) / Number(denominator);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
}
