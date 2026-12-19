// CONTRACT — owner: animation agent. Quiet ambient sound (generated with WebAudio — no files), off by default.
// Uses useApp().sound. Renders a small toggle button (equalizer bars) — placed in the Header.
export function SoundToggle({ className }: { className?: string }) { return <button className={className} type="button" aria-pressed={false}>♪</button> }
