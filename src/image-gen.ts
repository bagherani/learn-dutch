type DrawThingsSuccess = {
  images: string[];
};

type DrawThingsError = {
  error?: string;
  detail?: string;
};

export async function generateDrawThingsImage(
  prompt: string,
  width: number = 1024,
  height: number = 570,
  steps: number = 3,
): Promise<Buffer> {
  // Draw Things uses whatever model is loaded in the app (e.g. FLUX.1 schnell).
  // Extra keys like civitai_model_name are rejected with HTTP 422 and no images.
  const payload = {
    prompt,
    width,
    height,
    steps,
  };

  const response = await fetch(`${process.env.DRAW_THINGS_API_URL}/sdapi/v1/txt2img`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = (await response.json()) as DrawThingsSuccess & DrawThingsError;

  if (!response.ok) {
    throw new Error(
      `Draw Things API ${response.status}: ${data.detail ?? data.error ?? JSON.stringify(data)}`,
    );
  }

  const image = data.images?.[0];
  if (!image) {
    throw new Error('Draw Things returned no images. Load a model in the app and try again.');
  }

  return Buffer.from(image, 'base64');
}
