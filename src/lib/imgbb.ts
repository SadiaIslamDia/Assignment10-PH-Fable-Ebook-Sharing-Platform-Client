export async function uploadImageToImgBB(file: File): Promise<string> {
  const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
  if (!apiKey || apiKey.includes('your_imgbb')) {
    throw new Error(
      'imgBB API key is not configured. Please set NEXT_PUBLIC_IMGBB_API_KEY in .env.local.'
    );
  }

  const formData = new FormData();
  formData.append('image', file);

  const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
    method: 'POST',
    body: formData,
  });

  const result = await response.json();
  if (!response.ok || !result.success) {
    throw new Error(result?.error?.message || 'Failed to upload image to imgBB');
  }

  return result.data.display_url || result.data.url;
}
