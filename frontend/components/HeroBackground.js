import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import media from '../data/media.json';

export default function HeroBackground() {
  const container = useRef(null);
  const video = useRef(null);
  const shouldPlay = useRef(false);
  const [source, setSource] = useState(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = navigator.connection;
    let inView = true;
    let ready = false;
    let idle;
    const eligible = () => desktop.matches && !reducedMotion.matches && !connection?.saveData && !['slow-2g', '2g', '3g'].includes(connection?.effectiveType);
    const update = () => {
      shouldPlay.current = ready && eligible() && inView && !document.hidden;
      if (!eligible()) {
        video.current?.pause(); setPlaying(false); setSource(false); return;
      }
      if (!ready) return;
      if (document.hidden || !inView) { video.current?.pause(); return; }
      setSource(true);
      video.current?.play()?.catch(() => setPlaying(false));
    };
    const afterLoad = () => {
      const start = () => { ready = true; update(); };
      idle = window.requestIdleCallback ? window.requestIdleCallback(start) : window.setTimeout(start, 250);
    };
    const observer = new IntersectionObserver(entries => { inView = entries[0].isIntersecting; update(); });
    observer.observe(container.current);
    desktop.addEventListener('change', update);
    reducedMotion.addEventListener('change', update);
    connection?.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    if (document.readyState === 'complete') afterLoad();
    else window.addEventListener('load', afterLoad, { once: true });
    return () => {
      observer.disconnect(); desktop.removeEventListener('change', update); reducedMotion.removeEventListener('change', update);
      connection?.removeEventListener('change', update); document.removeEventListener('visibilitychange', update);
      window.removeEventListener('load', afterLoad);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle); else clearTimeout(idle);
    };
  }, []);
  return <div ref={container} aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
    <Image src={media['hero-poster']} alt="" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
    {source && <video ref={video} src={media['hero-background']} muted loop playsInline preload="auto"
      onPlaying={() => setPlaying(true)} onError={() => setPlaying(false)}
      onCanPlay={event => { if (shouldPlay.current) event.currentTarget.play()?.catch(() => setPlaying(false)); }}
      tabIndex={-1} style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: playing ? 1 : 0 }} />}
  </div>;
}
