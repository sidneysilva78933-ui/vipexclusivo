import { useState } from 'react';

const LOGO_URL = 'https://i.postimg.cc/8CFG64q5/09185957552366.webp';
const DESTINATION_URL = 'https://acessomcmirellavip.vercel.app/';

function PrivacyLogoFallback() {
  return (
    <div className="inline-flex items-center gap-3 select-none" aria-label="Privacy">
      <svg
        width="54"
        height="54"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M20 4C11.163 4 4 10.94 4 19.5C4 23.16 5.31 26.52 7.5 29.17L6 36L13.24 33.63C15.32 34.51 17.6 35 20 35C28.837 35 36 28.06 36 19.5C36 10.94 28.837 4 20 4Z"
          stroke="#EF6336"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="17.5" r="4.5" stroke="#EF6336" strokeWidth="2.8" />
        <path
          d="M15.5 27.5C16.2 24.4 17.9 22.8 20 22.8C22.1 22.8 23.8 24.4 24.5 27.5"
          stroke="#EF6336"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[46px] font-bold tracking-[-0.03em] text-[#2B2B2B] leading-none">
        privacy<sup className="text-[14px] font-semibold ml-0.5 text-[#555555]">®</sup>
      </span>
    </div>
  );
}

export default function App() {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <main className="min-h-screen w-full bg-white flex items-center justify-center px-5 py-10">
      <section
        aria-label="Verificação de idade"
        className="w-full max-w-[440px] flex flex-col items-center text-center"
      >
        {/* Top VIP Badge */}
        <div className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FFF5EE] border border-[#FDE2D0] px-5 py-2 select-none">
          <span aria-hidden="true" className="text-[13px] leading-none">
            🔥
          </span>
          <span className="text-[12.5px] sm:text-[13px] font-bold uppercase tracking-[0.04em] text-[#E65525] leading-none whitespace-nowrap">
            CONTEÚDO VIP EXCLUSIVO
          </span>
          <span aria-hidden="true" className="text-[13px] leading-none">
            🔥
          </span>
        </div>

        {/* Logo */}
        <div className="mt-[34px] sm:mt-[38px] flex items-center justify-center w-full">
          {!logoFailed ? (
            <img
              src={LOGO_URL}
              alt="Privacy"
              referrerPolicy="no-referrer"
              onError={() => setLogoFailed(true)}
              className="w-[270px] sm:w-[330px] max-h-[190px] sm:max-h-[220px] h-auto object-contain select-none"
            />
          ) : (
            <PrivacyLogoFallback />
          )}
        </div>

        {/* Age Warning Copy */}
        <div className="mt-[38px] sm:mt-[44px] text-[#222222] text-[15px] sm:text-[15.5px] font-bold leading-[1.45] tracking-[-0.01em]">
          <p>
            Este site é uma comunidade adulta que contém
            <br className="hidden min-[380px]:inline" />{' '}
            material sexualmente explícito.
          </p>
          <p className="mt-2.5">
            Você deve ter 18 anos ou mais para entrar.
          </p>
        </div>

        {/* Primary CTA Button */}
        <div className="mt-[38px] sm:mt-[42px] w-full flex justify-center">
          <a
            href={DESTINATION_URL}
            className="vip-cta-button inline-flex items-center justify-center w-full max-w-[348px] h-[54px] px-6 rounded-[11px] text-white text-[13.5px] sm:text-[14.5px] font-bold uppercase tracking-[0.03em] whitespace-nowrap no-underline cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EB5B2B]"
          >
            TENHO 18 ANOS OU MAIS - ENTRAR
          </a>
        </div>
      </section>
    </main>
  );
}
