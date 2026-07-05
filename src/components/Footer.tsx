import { ArrowRightIcon } from "@/components/icons";
import { socialIcons } from "@/components/icons";
import { socialLinks } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="relative overflow-hidden px-6 pb-12 pt-16 sm:px-10">
      <div className="mx-auto max-w-[1432px]">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
          {/* Socials */}
          <div>
            <h3 className="text-[22px] font-normal tracking-[-0.01em] text-white">
              Find us on our Socials
            </h3>
            <div className="mt-6 flex items-center gap-6">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.label];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="text-white/70 transition-colors duration-300 hover:text-white"
                  >
                    {Icon ? <Icon className="h-5 w-5" /> : social.label}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:max-w-[480px] lg:justify-self-end">
            <h3 className="text-[22px] font-normal leading-[1.25] tracking-[-0.01em] text-white">
              Subscribe to our Newsletter for the latest news from Deformo.
            </h3>
            <div className="mt-8">
              <input
                type="email"
                placeholder="Email"
                className="w-full rounded-[10px] border border-white/15 bg-white/10 px-5 py-4 text-[15px] text-white placeholder:text-white/50 backdrop-blur-md outline-none focus:border-white/30"
              />
              <button
                type="button"
                className="group mt-3 flex w-full items-center justify-center gap-3 rounded-[10px] bg-white/85 px-5 py-4 text-[15px] font-medium text-ink backdrop-blur-md transition-colors duration-300 hover:bg-white"
              >
                Subscribe
                <ArrowRightIcon className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <p className="mt-4 flex items-start gap-2 text-[13px] text-white/60">
                <span className="mt-0.5 inline-block h-3.5 w-3.5 shrink-0 rounded-[3px] border border-white/30" />
                By subscribing, you agree to our Terms of Service and Privacy
                Policy
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-24 flex flex-col items-start gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="text-[20px] font-extrabold tracking-[-0.02em] text-white">
              DEFORMO
            </span>
            <span className="h-[5px] w-[5px] rounded-full bg-white/40" />
            <span className="font-serif text-[15px] text-white/55">
              @2026 - All rights reserved.
            </span>
          </div>
          <div className="flex items-center gap-8 text-[14px] text-white/60">
            <a href="#" className="transition-colors hover:text-white">
              Terms of Service
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
