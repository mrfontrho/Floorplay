interface PromptEvent extends Event { prompt(): Promise<void>; userChoice: Promise<{ outcome: string }> }
let saved: PromptEvent | null = null;
export let changed: () => void = () => {};
export const onInstallChange = (f: () => void) => { changed = f; };
export function watchInstall() {
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); saved = e as PromptEvent; changed(); });
  addEventListener('appinstalled', () => { saved = null; changed(); });
}
export const installed = () => matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;
export const canInstall = () => !!saved;
export const isApple = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (/macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
/** Browsers inside other apps (Instagram, Facebook and so on) cannot install anything. */
export const insideApp = () => /FBAN|FBAV|Instagram|Line\/|Snapchat|TikTok|musical_ly|Twitter/i.test(navigator.userAgent);
export async function askInstall(): Promise<boolean> { if (!saved) return false; const e = saved; saved = null; await e.prompt(); const c = await e.userChoice; return c.outcome === 'accepted'; }
