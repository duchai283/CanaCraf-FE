export async function postJSON<TPayload extends Record<string, unknown>, TResponse = unknown>(
  url: string,
  payload: TPayload,
  init?: RequestInit
): Promise<TResponse> {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    body: JSON.stringify(payload),
    ...init,
  });

  if (!response.ok) {
    const message = await parseError(response);
    throw new Error(message || `Request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as TResponse;
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    return (await response.json()) as TResponse;
  }

  return undefined as TResponse;
}

async function parseError(response: Response) {
  try {
    const data = await response.json();
    if (typeof data === "object" && data && "message" in data) {
      return String(data.message);
    }
  } catch (error) {
    console.error("Failed to parse error response", error);
  }
  return undefined;
}
