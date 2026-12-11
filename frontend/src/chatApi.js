// Frontend API client only. No conversation engine or server is included.
const apiUrl = import.meta.env.VITE_CHAT_API_URL;
export const previewMode = !apiUrl;

export async function getReply(payload) {
  if (previewMode) {
    return '[UI preview] This is a placeholder response. Your team’s backend will provide Alan’s actual reply.';
  }
  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error('Request failed');
  }
  const data = await response.json();
  if (!data || typeof data.reply !== 'string') {
    throw new Error('Invalid reply');
  }
  return data.reply;
}
