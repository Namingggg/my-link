export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-x-hidden bg-[#ffe873] px-6 py-20 font-sans text-black selection:bg-black selection:text-white dark:bg-black dark:text-white dark:selection:bg-[#ffe873] dark:selection:text-black">
      
      {/* Decorative shapes for Neo Brutalism */}
      <div className="absolute top-12 right-12 hidden md:block">
        <svg width="120" height="120" viewBox="0 0 100 100" className="animate-[spin_12s_linear_infinite]">
          <polygon points="50,5 95,95 5,95" fill="#f472b6" stroke="black" strokeWidth="5" className="dark:stroke-white dark:shadow-[8px_8px_0_0_#fff]" />
        </svg>
      </div>
      <div className="absolute bottom-24 left-16 hidden md:block">
        <div className="h-28 w-28 border-4 border-black bg-[#4ade80] rounded-full shadow-[8px_8px_0_0_#000] dark:border-white dark:shadow-[8px_8px_0_0_#fff]"></div>
      </div>
      <div className="absolute top-1/4 left-8 hidden lg:block">
        <div className="h-16 w-16 rotate-12 border-4 border-black bg-[#60a5fa] shadow-[6px_6px_0_0_#000] dark:border-white dark:shadow-[6px_6px_0_0_#fff]"></div>
      </div>

      <main className="z-10 flex w-full max-w-[1200px] flex-col items-center gap-12 text-center md:gap-16">
        
        {/* Intro */}
        <div className="flex flex-col items-center gap-6 md:gap-8">
          <div className="mb-2 inline-block -rotate-2 border-4 border-black bg-[#60a5fa] px-6 py-2 shadow-[6px_6px_0_0_#000] dark:border-white dark:shadow-[6px_6px_0_0_#fff] transition-transform hover:-rotate-6 hover:scale-105">
            <span className="text-xl font-bold uppercase tracking-[0.2em] text-black">
              Frontend Designer
            </span>
          </div>

          <h1 className="text-[5rem] font-black uppercase leading-[0.9] tracking-tighter sm:text-8xl lg:text-[10rem]">
            홍길동
          </h1>
          
          <div className="relative mt-4 group">
            <p className="relative z-10 max-w-2xl border-4 border-black bg-white p-8 text-xl font-bold leading-relaxed text-black shadow-[12px_12px_0_0_#000] transition-transform duration-300 group-hover:-translate-y-1 group-hover:-translate-x-1 group-hover:shadow-[16px_16px_0_0_#000] dark:border-white dark:bg-zinc-900 dark:text-white dark:shadow-[12px_12px_0_0_#fff] dark:group-hover:shadow-[16px_16px_0_0_#fff] md:text-3xl text-left">
              안녕하세요! 바이브 코딩을 배우고 있는 대학생입니다. 
              <br className="mt-4 hidden sm:block" /> 
              아름다운 UI와 사용자 경험을 만드는 것에 매료되어 있습니다. 매일 새로운 것을 배우고 적용하며 성장 중입니다.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex w-full max-w-2xl flex-col items-center gap-6 sm:flex-row sm:justify-center md:gap-10 mt-6 mt-8">
          <a
            className="group relative flex w-full items-center justify-center gap-4 border-4 border-black bg-[#f472b6] px-8 py-6 text-2xl font-black text-black shadow-[8px_8px_0_0_#000] transition-all hover:translate-x-[4px] hover:translate-y-[4px] hover:bg-[#ec4899] hover:shadow-none dark:border-white dark:shadow-[8px_8px_0_0_#fff] dark:hover:shadow-none sm:w-auto"
            href="#"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            프로젝트 보기
          </a>
          <a
            className="group relative flex w-full items-center justify-center gap-4 border-4 border-black bg-white px-8 py-6 text-2xl font-black text-black shadow-[8px_8px_0_0_#000] transition-all hover:translate-x-[4px] hover:translate-y-[4px] hover:bg-gray-100 hover:shadow-none dark:border-white dark:bg-zinc-800 dark:text-white dark:shadow-[8px_8px_0_0_#fff] dark:hover:bg-zinc-700 dark:hover:shadow-none sm:w-auto"
            href="#"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            연락하기
          </a>
        </div>
      </main>

      <footer className="absolute bottom-6 font-black tracking-widest text-black underline decoration-4 underline-offset-8 dark:text-white dark:decoration-white">
        © 2024 HONG GIL-DONG
      </footer>
    </div>
  );
}
