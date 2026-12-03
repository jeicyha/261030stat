// Gemini API 설정
// API 키는 "이 브라우저의 localStorage"에만 저장합니다.
// 사이트 코드, .env, Firestore 등 서버 쪽에는 절대 저장하지 않습니다.

export const GEMINI_ASSISTANT_MODEL = "gemini-3.5-flash-lite"; // 조교(대화) 모델
export const GEMINI_IMAGE_MODEL = "gemini-3.1-flash-lite-image"; // 이미지 모델

const STORAGE_KEY = "gemini_api_key";
const API_BASE = "https://generativelanguage.googleapis.com/v1beta";

export function getGeminiApiKey(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function saveGeminiApiKey(key: string): void {
  localStorage.setItem(STORAGE_KEY, key.trim());
}

export function clearGeminiApiKey(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* 무시 */
  }
}

/** 화면 표시용: 앞 4자리와 끝 4자리만 보여 줍니다. */
export function maskKey(key: string): string {
  if (key.length <= 8) return "••••••••";
  return `${key.slice(0, 4)}••••••••${key.slice(-4)}`;
}

export type ModelCheck = { model: string; ok: boolean; message: string };

/**
 * 연결 테스트: 두 모델의 정보를 조회해 키가 유효한지, 모델을 쓸 수 있는지 확인합니다.
 * 모델 정보 조회는 텍스트·이미지를 생성하지 않으므로 사용량이 거의 들지 않습니다.
 * 키는 URL이 아니라 요청 헤더(x-goog-api-key)로 보냅니다.
 */
export async function testGeminiConnection(key: string): Promise<ModelCheck[]> {
  const models = [GEMINI_ASSISTANT_MODEL, GEMINI_IMAGE_MODEL];
  return Promise.all(models.map((m) => checkModel(key, m)));
}

async function checkModel(key: string, model: string): Promise<ModelCheck> {
  try {
    const res = await fetch(`${API_BASE}/models/${encodeURIComponent(model)}`, {
      headers: { "x-goog-api-key": key },
    });
    if (res.ok) return { model, ok: true, message: "연결 성공" };

    let detail = "";
    try {
      const body = await res.json();
      detail = body?.error?.message ?? "";
    } catch {
      /* 본문 없음 */
    }
    const reason =
      res.status === 400 || res.status === 401 || res.status === 403
        ? "API 키가 올바르지 않거나 권한이 없습니다."
        : res.status === 404
          ? "이 모델 이름을 찾을 수 없습니다."
          : res.status === 429
            ? "요청 한도를 넘었습니다. 잠시 후 다시 시도하세요."
            : `오류가 발생했습니다 (HTTP ${res.status}).`;
    return { model, ok: false, message: detail ? `${reason} (${detail})` : reason };
  } catch {
    return { model, ok: false, message: "네트워크 오류로 연결하지 못했습니다." };
  }
}
