export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-zinc-50 font-sans transition-colors duration-500 dark:bg-black">
      
      {/* Animated Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] rounded-full bg-purple-300 opacity-40 mix-blend-multiply blur-3xl filter animate-blob animation-delay-2000 dark:bg-purple-900 dark:opacity-20"></div>
      <div className="absolute top-[10%] right-[-10%] w-[40rem] h-[40rem] rounded-full bg-indigo-300 opacity-40 mix-blend-multiply blur-3xl filter animate-blob animation-delay-4000 dark:bg-indigo-900 dark:opacity-20"></div>
      <div className="absolute bottom-[-10%] left-[20%] w-[40rem] h-[40rem] rounded-full bg-pink-300 opacity-40 mix-blend-multiply blur-3xl filter animate-blob dark:bg-pink-900 dark:opacity-20"></div>

      <main className="z-10 flex w-full max-w-lg flex-col items-center gap-8 rounded-3xl border border-white/40 bg-white/60 p-10 text-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] backdrop-blur-xl transition-all duration-500 hover:shadow-[0_8px_40px_rgb(0,0,0,0.16)] dark:border-zinc-800/50 dark:bg-zinc-950/60">
        
        {/* Profile Image with Glow Pulse */}
        <div className="relative group">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 opacity-60 blur-md transition duration-500 group-hover:opacity-100 group-hover:duration-200 animate-pulse"></div>
          <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-zinc-100/90 text-4xl font-bold text-zinc-800 shadow-inner backdrop-blur-md dark:bg-zinc-900/90 dark:text-zinc-200">
            홍
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="bg-gradient-to-br from-zinc-800 to-zinc-500 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent dark:from-white dark:to-zinc-400">
            홍길동
          </h1>
          <p className="font-semibold text-indigo-500 dark:text-indigo-400 tracking-wider uppercase text-sm mt-1">
            Frontend Designer
          </p>
          <p className="mt-3 max-w-md text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
            안녕하세요! 바이브 코딩을 배우고 있는 대학생입니다. 
            <br className="hidden sm:block" /> 
            아름다운 UI와 사용자 경험을 만드는 것에 매료되어 있습니다.
          </p>
        </div>

        <div className="flex w-full flex-col gap-4 pt-6 sm:flex-row sm:justify-center">
          <a
            className="flex items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-1 hover:bg-zinc-800 hover:shadow-xl active:translate-y-0 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            href="#"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            프로젝트 보기
          </a>
          <a
            className="flex items-center justify-center gap-2 rounded-2xl border border-zinc-200/60 bg-white/40 px-8 py-3.5 text-sm font-semibold text-zinc-900 shadow-md backdrop-blur-md transition-all hover:-translate-y-1 hover:border-zinc-300 hover:bg-white/80 hover:shadow-lg active:translate-y-0 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-white dark:hover:border-zinc-700 dark:hover:bg-zinc-800/80"
            href="#"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            연락하기
          </a>
        </div>
      </main>

      <footer className="absolute bottom-8 mt-16 z-10 text-sm text-zinc-500 dark:text-zinc-400 font-medium tracking-wide">
        © 2024 Hong Gil-dong. All rights reserved.
      </footer>
    </div>
  );
}
