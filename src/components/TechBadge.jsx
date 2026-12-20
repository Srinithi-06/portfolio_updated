import { Bot, Braces, Cpu, Database, Globe, Layers } from 'lucide-react';

function BrandSvg({ name, className = 'h-4 w-4' }) {
  switch (name) {
    case 'React.js':
    case 'ReactJS':
    case 'React Native':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path
            d="M10.8 17.6c0 1.4-.8 2.1-2 2.1-.9 0-1.5-.4-1.9-1.1l1.2-.7c.2.4.4.6.8.6.4 0 .6-.2.6-.8v-4.4h1.3v4.3zm2.3.1c.4.6.9 1 1.7 1 .7 0 1.1-.3 1.1-.7 0-.5-.4-.7-1.2-1l-.4-.2c-1.1-.5-1.9-1.1-1.9-2.3 0-1.1.9-2 2.2-2 1 0 1.7.3 2.2 1.2l-1.2.8c-.3-.5-.5-.7-1-.7s-.8.3-.8.6c0 .4.3.6 1 .9l.4.2c1.3.6 2.1 1.1 2.1 2.4 0 1.4-1.1 2.1-2.5 2.1-1.4 0-2.3-.7-2.8-1.6l1.1-.7z"
            fill="#1C1917"
          />
        </svg>
      );
    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#3178C6" />
          <path
            d="M10.5 12.2H8.4v6.6H6.8v-6.6H4.7v-1.3h5.8v1.3zm2.4 4.8c.4.4 1 .7 1.7.7.7 0 1.1-.3 1.1-.7 0-.5-.4-.7-1.2-1l-.5-.2c-1-.4-1.8-1-1.8-2.2 0-1.1.9-2 2.2-2 .9 0 1.6.3 2.1 1l-1.1.8c-.3-.4-.6-.6-1-.6s-.8.2-.8.6c0 .4.3.6 1 .9l.5.2c1.3.5 2 1.1 2 2.3 0 1.4-1.1 2.1-2.5 2.1-1.2 0-2.1-.5-2.6-1.2l.9-.7z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2z"
            fill="#339933"
          />
          <path
            d="M12 6.8l4.5 2.6v5.2L12 17.2l-4.5-2.6V9.4L12 6.8z"
            fill="#FFFFFF"
            fillOpacity="0.22"
          />
        </svg>
      );
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M11.9 2C8.4 2 8.7 3.5 8.7 3.5v1.6h3.3v.5H6.5S4 5.3 4 8.9s2.2 3.5 2.2 3.5h1.3v-1.7s-.1-2.2 2.1-2.2h3.7s2.1 0 2.1-2V4.1S15.7 2 11.9 2zm-1.8 1.2c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c3.5 0 3.2-1.5 3.2-1.5v-1.6H12v-.5h5.5S20 18.7 20 15.1s-2.2-3.5-2.2-3.5h-1.3v1.7s.1 2.2-2.1 2.2h-3.7s-2.1 0-2.1 2v2.4S8.3 22 12.1 22zm1.8-1.2c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7z"
            fill="#FFD43B"
          />
        </svg>
      );
    case 'FastAPI':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#009688" />
          <path d="M12.7 6L8.2 13h3.5l-.6 5 4.7-7h-3.5l.4-5z" fill="#FFFFFF" />
        </svg>
      );
    case 'HTML':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3z" fill="#E34F26" />
          <path d="M7.5 7.5h9l-.3 2.2h-6l.2 2.2h5.6l-.5 5-3.5 1-3.5-1-.2-2.4h2.1l.1 1 1.5.4 1.5-.4.2-1.8H8.1L7.5 7.5z" fill="#FFFFFF" />
        </svg>
      );
    case 'CSS':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3z" fill="#1572B6" />
          <path d="M7.5 7.5h9l-.2 2.2H9.8l.2 2h6.1l-.5 5.2-3.6 1-3.6-1-.2-2.4h2.1l.1 1 1.6.4 1.6-.4.2-1.9H8.1L7.5 7.5z" fill="#FFFFFF" />
        </svg>
      );
    case 'C':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2z" fill="#283593" />
          <path
            d="M15.6 14.3A4.3 4.3 0 1115.6 9.7l-1.7 1a2.3 2.3 0 100 2.6l1.7 1z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'C++':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2z" fill="#00599C" />
          <path
            d="M12.8 14.2a3.7 3.7 0 110-4.4l-1.4.9a2 2 0 100 2.6l1.4.9zM15.5 11.4h-1v1h1v1h1v-1h1v-1h-1v-1h-1v1zm3.2 0h-1v1h1v1h1v-1h1v-1h-1v-1h-1v1z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'Java':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M7 13h9a3 3 0 010 6H7v-6z" stroke="#E76F00" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M16 14.5h1.8a1.7 1.7 0 010 3.4H16" stroke="#E76F00" strokeWidth="1.6" />
          <path d="M10 9.5c0-1.5 1.8-2 1.8-3.5M13.5 9.5c0-1.5 1.8-2 1.8-3.5" stroke="#5382A1" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'Spring Boot':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#6DB33F" />
          <path d="M12 6.5v5.5M8.8 8.3a5 5 0 106.4 0" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'Express':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#27272A" />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fontFamily="monospace"
            fontWeight="700"
            fontSize="11"
            fill="#FFFFFF"
          >
            ex
          </text>
        </svg>
      );
    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 2.5s5 4.8 5 10.5c0 4.4-3.3 7.3-5 8.5-1.7-1.2-5-4.1-5-8.5C7 7.3 12 2.5 12 2.5z"
            fill="#47A248"
          />
          <path d="M12 5.5v16" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.6" />
        </svg>
      );
    case 'PostgreSQL':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#336791" />
          <path
            d="M8.5 10.5c0-2.1 1.6-3.5 3.5-3.5s3.5 1.4 3.5 3.5c0 1.4-.6 2.5-1.5 3.2v2.8c0 .8-.7 1.5-1.5 1.5h-1c-.8 0-1.5-.7-1.5-1.5v-2.8c-.9-.7-1.5-1.8-1.5-3.2z"
            fill="#FFFFFF"
            fillOpacity="0.9"
          />
        </svg>
      );
    case 'MySQL':
    case 'SQL':
      return <Database className={`${className} text-[#00758F] dark:text-[#66b8cc]`} />;
    case 'GraphQL':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" stroke="#E10098" strokeWidth="1.6" />
          <polygon points="12,3 20,16.5 4,16.5" stroke="#E10098" strokeWidth="1.4" />
          <circle cx="12" cy="3" r="1.4" fill="#E10098" />
          <circle cx="20" cy="7.5" r="1.4" fill="#E10098" />
          <circle cx="20" cy="16.5" r="1.4" fill="#E10098" />
          <circle cx="12" cy="21" r="1.4" fill="#E10098" />
          <circle cx="4" cy="16.5" r="1.4" fill="#E10098" />
          <circle cx="4" cy="7.5" r="1.4" fill="#E10098" />
        </svg>
      );
    case 'Git':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="12" cy="9" r="1.4" fill="#FFFFFF" />
          <circle cx="12" cy="15" r="1.4" fill="#FFFFFF" />
          <circle cx="15" cy="12" r="1.4" fill="#FFFFFF" />
          <path d="M12 9v6M12 10.5l3 1.5" stroke="#FFFFFF" strokeWidth="1.4" />
        </svg>
      );
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.72 0 0 .84-.27 2.75 1.05A9.35 9.35 0 0112 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0022 12.26C22 6.58 17.52 2 12 2z"
          />
        </svg>
      );
    case 'Postman':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#FF6C37" />
          <path d="M8 14.5l5.5-5.5 2.5 2.5-5.5 5.5H8v-2.5z" fill="#FFFFFF" />
        </svg>
      );
    case 'Vercel':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <polygon points="12,4 21,19 3,19" />
        </svg>
      );
    case 'AWS':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5 15.5c4.5 3 9.5 3 14 0" stroke="#FF9900" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M17.5 13.8l2 1.2-.8 2.1" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <text
            x="12"
            y="12"
            textAnchor="middle"
            fontFamily="sans-serif"
            fontWeight="700"
            fontSize="7.5"
            fill="currentColor"
          >
            aws
          </text>
        </svg>
      );
    case 'AI Agents':
      return <Bot className={`${className} text-[#b4532a] dark:text-[#e0a672]`} />;
    case 'REST APIs':
      return <Globe className={`${className} text-[#1b4332] dark:text-[#74c69d]`} />;
    case 'DSA':
      return <Braces className={`${className} text-[#1b4332] dark:text-[#74c69d]`} />;
    case 'OOPS':
      return <Layers className={`${className} text-[#b4532a] dark:text-[#e0a672]`} />;
    case 'DBMS':
      return <Cpu className={`${className} text-[#1b4332] dark:text-[#74c69d]`} />;
    default:
      return <Braces className={className} />;
  }
}

export default function TechBadge({ name, variant = 'pill' }) {
  if (variant === 'tile') {
    return (
      <div
        className="group/badge relative flex cursor-default items-center gap-2.5 overflow-hidden rounded-xl border border-[#ded6c8] bg-[#f7f3ec] px-3.5 py-2.5 text-sm font-medium text-[#1c1917] transition-all duration-250 hover:-translate-y-1 hover:scale-[1.04] hover:border-transparent hover:bg-gradient-to-br hover:from-[#1b4332] hover:via-[#2d6a4f] hover:to-[#b4532a] hover:text-[#f7f3ec] hover:shadow-[0_12px_26px_-10px_rgba(27,67,50,0.48)] dark:border-[#2a332d] dark:bg-[#111512] dark:text-[#d8d1c4] dark:hover:from-[#2d6a4f] dark:hover:via-[#1b4332] dark:hover:to-[#b4532a] dark:hover:text-white"
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#fcfaf6] shadow-2xs transition-transform duration-250 group-hover/badge:scale-110 dark:bg-[#19201b]">
          <BrandSvg name={name} className="h-4 w-4" />
        </span>
        <span className="tracking-tight">{name}</span>
      </div>
    );
  }

  return (
    <span className="group/badge inline-flex cursor-default items-center gap-1.5 rounded-lg border border-[#e3dbcd] bg-[#f7f3ec] px-2.5 py-1 font-mono text-[11px] font-medium text-[#3d3732] transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.04] hover:border-transparent hover:bg-gradient-to-r hover:from-[#1b4332] hover:to-[#b4532a] hover:text-[#f7f3ec] hover:shadow-sm dark:border-[#2a332d] dark:bg-[#111512] dark:text-[#d8d1c4] dark:hover:from-[#2d6a4f] dark:hover:to-[#b4532a] dark:hover:text-white">
      <BrandSvg name={name} className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/badge:scale-110" />
      <span>{name}</span>
    </span>
  );
}
