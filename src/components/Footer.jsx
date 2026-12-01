import { Mail, Send } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';

const socialLinks = [
  { icon: SiGithub, href: 'https://github.com/lensen-degife', label: 'GitHub' },
  {
    icon: FaLinkedin,
    href: 'https://www.linkedin.com/in/lensen-degife/',
    label: 'LinkedIn',
  },
  { icon: Mail, href: 'mailto:lensendegife@gmail.com', label: 'Email' },
  { icon: Send, href: 'https://t.me/CipherLens', label: 'Telegram' },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#f8f8f3] border-t border-black/15 py-14 font-sans text-black/60 transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-baseline justify-between gap-8 pb-10 border-b border-black/15">
          <div>
            <div className="font-serif text-2xl font-normal text-black tracking-tight">
              Lensen Degife
            </div>
            <p className="font-sans text-xs text-black/50 mt-1">
              Full-Stack &amp; Backend Developer · Addis Ababa, Ethiopia
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-wider">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-black hover:text-[#2f5bb8] transition-colors"
                >
                  <Icon size={14} className="text-[#2f5bb8]" />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] text-black/50">
          <div>
            © {new Date().getFullYear()} Lensen Degife · All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
