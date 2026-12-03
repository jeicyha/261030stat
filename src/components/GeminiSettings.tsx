import { useState } from "react";
import {
  GEMINI_ASSISTANT_MODEL,
  GEMINI_IMAGE_MODEL,
  clearGeminiApiKey,
  getGeminiApiKey,
  maskKey,
  saveGeminiApiKey,
  testGeminiConnection,
  type ModelCheck,
} from "../services/geminiSettings";

const btn = "rounded-md bg-gradient-to-r from-navy-700 to-accent-700 px-4 py-2 text-sm font-medium text-white hover:brightness-110 disabled:opacity-50";
const btnOutline = "rounded-md border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50 disabled:opacity-50 dark:border-slate-600 dark:hover:bg-slate-800";
const btnDanger = "rounded-md border border-red-300 px-4 py-2 text-sm text-red-700 hover:bg-red-50 disabled:opacity-50 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-950";

type Notice = { kind: "ok" | "error" | "info"; text: string } | null;

export default function GeminiSettings() {
  const [savedKey, setSavedKey] = useState<string | null>(() => getGeminiApiKey());
  const [draft, setDraft] = useState("");
  const [show, setShow] = useState(false);
  const [testing, setTesting] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const [results, setResults] = useState<ModelCheck[] | null>(null);

  function handleSave() {
    const key = draft.trim();
    if (!key) {
      setNotice({ kind: "error", text: "API 키를 입력하세요." });
      return;
    }
    try {
      saveGeminiApiKey(key);
      setSavedKey(key);
      setDraft("");
      setShow(false);
      setResults(null);
      setNotice({ kind: "ok", text: "이 브라우저에 저장했습니다." });
    } catch {
      setNotice({ kind: "error", text: "저장하지 못했습니다. 브라우저의 저장소(쿠키·사이트 데이터) 설정을 확인하세요." });
    }
  }

  async function handleTest() {
    const key = draft.trim() || savedKey;
    if (!key) {
      setNotice({ kind: "error", text: "테스트할 API 키가 없습니다. 먼저 키를 입력하세요." });
      return;
    }
    setTesting(true);
    setNotice({ kind: "info", text: draft.trim() ? "입력한 키(아직 저장 안 됨)로 테스트하는 중…" : "저장된 키로 테스트하는 중…" });
    setResults(null);
    const r = await testGeminiConnection(key);
    setResults(r);
    setTesting(false);
    setNotice(
      r.every((x) => x.ok)
        ? { kind: "ok", text: "두 모델 모두 연결되었습니다." }
        : { kind: "error", text: "일부 모델에 연결하지 못했습니다. 아래 결과를 확인하세요." },
    );
  }

  function handleDelete() {
    if (!savedKey) return;
    if (!window.confirm("이 브라우저에 저장된 Gemini API 키를 삭제할까요?")) return;
    clearGeminiApiKey();
    setSavedKey(null);
    setDraft("");
    setResults(null);
    setNotice({ kind: "info", text: "키를 삭제했습니다." });
  }

  const noticeStyle =
    notice?.kind === "ok"
      ? "border-green-300 bg-green-50 text-green-900 dark:border-green-800 dark:bg-green-950 dark:text-green-100"
      : notice?.kind === "error"
        ? "border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-100"
        : "border-slate-300 bg-slate-50 text-slate-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100";

  return (
    <section aria-labelledby="gemini-settings-title" className="mb-10 rounded-xl border border-slate-200 p-6 shadow-soft dark:border-slate-700">
      <h2 id="gemini-settings-title" className="text-lg font-bold text-navy-900 dark:text-white">Gemini API 설정</h2>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
        API 키는 <strong>지금 사용 중인 이 브라우저에만</strong> 저장되며, 사이트 서버나 Firestore로 전송·저장되지 않습니다.
        다른 컴퓨터나 브라우저에서는 다시 입력해야 합니다.
      </p>

      <dl className="mt-4 grid gap-x-4 gap-y-1 text-sm sm:grid-cols-[max-content_1fr]">
        <dt className="text-slate-500 dark:text-slate-400">조교 모델</dt>
        <dd className="font-mono">{GEMINI_ASSISTANT_MODEL}</dd>
        <dt className="text-slate-500 dark:text-slate-400">이미지 모델</dt>
        <dd className="font-mono">{GEMINI_IMAGE_MODEL}</dd>
        <dt className="text-slate-500 dark:text-slate-400">저장된 키</dt>
        <dd className="font-mono">{savedKey ? maskKey(savedKey) : <span className="font-sans text-slate-500">없음</span>}</dd>
      </dl>

      <form
        className="mt-4"
        onSubmit={(e) => {
          e.preventDefault();
          handleSave();
        }}
      >
        <label htmlFor="gemini-key" className="block text-sm font-medium">
          {savedKey ? "새 API 키 (바꿀 때만 입력)" : "API 키"}
        </label>
        <div className="mt-1 flex gap-2">
          <input
            id="gemini-key"
            type={show ? "text" : "password"}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            autoComplete="off"
            spellCheck={false}
            placeholder="AIza…"
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm dark:border-slate-600 dark:bg-slate-900"
          />
          <button type="button" className={btnOutline} onClick={() => setShow((s) => !s)} aria-pressed={show}>
            {show ? "숨기기" : "보기"}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button type="submit" className={btn} disabled={!draft.trim()}>저장</button>
          <button type="button" className={btnOutline} onClick={handleTest} disabled={testing || (!draft.trim() && !savedKey)}>
            {testing ? "테스트 중…" : "연결 테스트"}
          </button>
          <button type="button" className={btnDanger} onClick={handleDelete} disabled={!savedKey}>키 삭제</button>
        </div>
      </form>

      {notice && (
        <p role="status" className={`mt-4 rounded-md border px-3 py-2 text-sm ${noticeStyle}`}>{notice.text}</p>
      )}

      {results && (
        <ul className="mt-3 space-y-1 text-sm">
          {results.map((r) => (
            <li key={r.model}>
              <span aria-hidden="true">{r.ok ? "✅" : "❌"}</span>{" "}
              <span className="font-mono">{r.model}</span> — {r.message}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
