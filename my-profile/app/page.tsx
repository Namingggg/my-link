export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white p-8 font-sans dark:bg-black">
      <main className="flex flex-col items-center gap-8 text-center">
        {/* 프로필 이미지 플레이스홀더 */}
        <div className="flex h-32 w-32 items-center justify-center rounded-full bg-zinc-100 text-4xl font-bold text-zinc-400 dark:bg-zinc-800 dark:text-zinc-600">
          홍
        </div>

        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-bold tracking-tight text-black dark:text-white">
            홍길동
          </h1>
          <p className="max-w-md text-xl leading-relaxed text-zinc-600 dark:text-zinc-400">
            안녕하세요! 바이브 코딩을 배우고 있는 대학생입니다.
          </p>
        </div>

        <div className="flex gap-4 pt-4">
          <a
            className="rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            href="#"
          >
            프로젝트 보기
          </a>
          <a
            className="rounded-full border border-zinc-200 px-6 py-3 text-sm font-medium transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
            href="#"
          >
            연락하기
          </a>
        </div>
      </main>

      <footer className="mt-16 text-sm text-zinc-500">
        © 2024 Hong Gil-dong. All rights reserved.
      </footer>
    </div>
  );
}
