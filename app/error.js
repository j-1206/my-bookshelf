'use client';

export default function Error({ error, retry }) {
  return (
    <main>
      <h1>문제가 발생했습니다</h1>
      <p className="desc">{error.message}</p>
      <button type="button" className="retry-btn" onClick={() => retry()}>
        다시 시도
      </button>
    </main>
  );
}