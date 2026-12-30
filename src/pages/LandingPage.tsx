import { useEffect, useRef, useState } from 'react';
import { motion, MotionConfig, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { AskPages } from '../components/landing/AskPages';
import { FoldText } from '../components/landing/FoldText';
import { FoldPage } from '../components/landing/FoldPage';
import { Logo } from '../components/landing/Logo';
import { ServerWakeBanner } from '../components/ui/ServerWakeBanner';
import { EASE } from '../components/ui/variants';
import { cn } from '../lib/cn';

interface Props {
  onGetStarted: () => void;
  onLogin: () => void;
  /** Opens a private sample workspace; resolves to an error message, or nothing on success. */
  onTryDemo: () => Promise<string | void>;
}

const REPO = 'https://github.com/karthik1122-code/dogear';

const VIEWS = [
  { key: 'page', tab: 'Write', text: 'Headings, to-dos, toggles and code, all from the “/” key.' },
  { key: 'tasks', tab: 'Pick the tasks', text: 'Dogear finds the action items. You tick the ones you want.' },
  { key: 'board', tab: 'Get them done', text: 'Drag tasks across the board. Each one opens the page it came from.' },
];

const H2 = 'text-[34px] font-medium leading-[1.08] tracking-[-0.035em] sm:text-[46px]';
const SCENE = 'absolute inset-0 h-full w-full object-cover object-[36%_100%] sm:object-bottom';

const DETAILS = [
  ['It only says Saved when it is', 'If you go offline, your edits wait and retry. If another tab changed the page, you choose which version to keep.'],
  ['Every version is kept', 'Dogear takes a snapshot as you write, up to 50 per page. Restore one and your current text goes into history too.'],
  ['You approve what AI writes', 'Copilot shows its draft first. Nothing touches your page until you insert it, and you can undo that.'],
  ['Share one page, not everything', 'Make a read-only link to a single page. Switch it off and the link stops working.'],
  ['Your data is yours to take', 'Export every page and task as one file, or delete your account and everything in it.'],
  ['Hands on the keyboard', 'Press ⌘K to search, / to add a block and ⌘J to ask. That’s most of it.'],
];

const FAQ = [
  ['Is Dogear free?', 'Yes, while it’s in beta. You don’t need a card.'],
  ['Does the AI make things up?', 'When you ask about your notes, it answers only from your pages and shows which ones. If it finds nothing, it says so.'],
  ['Which AI does it use?', 'Google Gemini, through our server. Finding your to-dos and searching your pages also work without it.'],
  ['Can two people edit a page at once?', 'Not yet. You can share a page for others to read. If you have it open in two tabs, Dogear warns you before anything is replaced.'],
];

export function LandingPage({ onGetStarted, onLogin, onTryDemo }: Props) {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');
  const [view, setView] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const shot = useRef<HTMLDivElement>(null), still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: shot, offset: ['start 1', 'start 0.35'] });
  const tilt = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [-26, 0]);
  const grow = useTransform(scrollYProgress, [0, 1], still ? [1, 1] : [0.92, 1]);
  const tryDemo = async () => {
    if (busy) return;
    setBusy(true); setProblem('');
    const p = await onTryDemo();
    if (p) { setProblem(p); setBusy(false); }
  };
  // The site is always light, whatever theme the app is set to.
  useEffect(() => {
    const root = document.documentElement, was = root.getAttribute('data-theme');
    root.setAttribute('data-theme', 'light');
    return () => { if (was) root.setAttribute('data-theme', was); };
  }, []);
  const demo = (cls: string) => <button onClick={tryDemo} disabled={busy} className={cn('btn !h-10 !rounded-[10px] !px-[17px] !text-[14.5px]', cls)}>{busy ? 'Opening the demo…' : 'Try the demo'}</button>;

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen overflow-x-clip bg-[#fbfbfa] text-fg">
      {busy && <ServerWakeBanner />}
      <header className="sticky top-0 z-40 bg-[#fbfbfa]/85 backdrop-blur-md">
        <div className="fit mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8">
          <a href="/" aria-label="Dogear home"><Logo size={21} fold="#7d9272" /></a>
          <nav className="hidden items-center gap-7 text-[14px] text-muted md:flex" aria-label="Primary">
            <a href="#ask" className="hover:text-fg">Ask</a>
            <a href="#app" className="hover:text-fg">The app</a>
            <a href="#questions" className="hover:text-fg">Questions</a>
          </nav>
          <div className="flex items-center gap-1.5">
            <button onClick={onLogin} className="btn !h-9 !text-[14px] hover:bg-black/[0.05]">Log in</button>
            <button onClick={onGetStarted} className="btn-primary !h-9 !px-3.5 !text-[14px]">Sign up</button>
          </div>
        </div>
      </header>

      <main>
        <section className="px-5 pt-14 sm:px-8 sm:pt-20">
          <div className="fit mx-auto max-w-[1200px] text-center">
            <h1 className="text-[44px] font-medium leading-[1.03] tracking-[-0.04em] sm:text-[66px]"><FoldText now text="Notes that" /> <span className="text-[#868c87]"><FoldText now text="get done" delay={0.18} /></span></h1>
            <p className="mx-auto mt-5 max-w-[27em] text-[17px] leading-relaxed text-muted">Fold a line in your notes and it becomes a task, with the person and the date already on it.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-2">
              <button onClick={onGetStarted} className="btn-primary !h-10 !rounded-[10px] !px-[17px] !text-[14.5px]">Start free <ArrowRight size={16} /></button>
              {demo('border border-black/15 bg-white hover:bg-black/[0.04]')}
            </div>
            {problem && <p role="alert" className="mx-auto mt-5 max-w-[34em] rounded-xl bg-white px-4 py-3 text-[15px] text-danger">{problem}</p>}
            {/* The board stands in the valley: the trees are the same painting, cut out and laid over it. */}
            <motion.div className="relative mt-14 aspect-[3/4] overflow-hidden rounded-[20px] bg-[#9db5ae] sm:aspect-[1200/760]" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.25, ease: EASE }}>
              <img src="/scene/land.webp" width={2400} height={1420} alt="" className={SCENE} />
              <motion.div className="absolute left-[6%] top-[9%] h-[46%] w-[150%] overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_rgb(15_25_20/.09),0_40px_80px_-20px_rgb(10_25_20/.45)] sm:left-[12%] sm:h-[54%] sm:w-[76%]" initial={{ y: 90 }} animate={{ y: 0 }} transition={{ duration: 1.2, delay: 0.35, ease: EASE }}>
                <img src="/shots/board.webp" width={2160} height={1350} alt="The Dogear board, with tasks made from meeting notes" className="block w-full" />
              </motion.div>
              <img src="/scene/trees.webp" width={2400} height={1420} alt="" className={SCENE} />
            </motion.div>
          </div>
        </section>

        <section className="px-5 pt-24 sm:px-8 sm:pt-36">
          <div className="fit mx-auto max-w-[1200px]">
            <h2 className={H2}><FoldText text="Decided in the meeting." /><br /><span className="text-[#868c87]"><FoldText text="On the list before you leave." /></span></h2>
            <p className="mt-4 max-w-[32em] text-[16px] leading-relaxed text-muted">Fold a line. The person and the date are read from your own words, so this part needs no AI.</p>
            <div className="mt-12"><FoldPage /></div>
          </div>
        </section>

        <section id="ask" className="scroll-mt-16 px-5 py-24 sm:px-8 sm:py-36"><div className="fit mx-auto max-w-[1160px]"><AskPages /></div></section>

        <section id="app" className="scroll-mt-16 px-5 pb-10 sm:px-8">
          <div className="fit mx-auto max-w-[1240px]">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className={H2}><FoldText text="One page, start to finish." /></h2>
              {demo('border border-black/15 bg-white hover:bg-black/[0.04]')}
            </div>
            <div className="mt-10 grid gap-x-8 sm:grid-cols-3" role="tablist" aria-label="Parts of the app">
              {VIEWS.map((v, i) => (
                <button key={v.key} role="tab" aria-selected={view === i} onClick={() => setView(i)} className={cn('relative border-t border-black/15 py-4 text-left transition-colors', view !== i && 'text-muted hover:text-fg')}>
                  {view === i && <motion.span layoutId="tab" className="absolute inset-x-0 -top-px h-px bg-fg" transition={{ type: 'spring', stiffness: 260, damping: 28 }} />}
                  <span className="block font-display text-[17px] font-medium tracking-[-0.02em]">{v.tab}</span><span className="mt-1 block max-w-[24em] text-[15px] leading-relaxed text-muted">{v.text}</span>
                </button>
              ))}
            </div>
            <motion.div ref={shot} style={{ rotateX: tilt, scale: grow, transformPerspective: 1600 }} className="relative mt-6 origin-top overflow-hidden rounded-[20px] bg-[url(/scene/land.webp)] bg-[length:210%] bg-[70%_22%] px-[5%] pt-[6%] sm:px-[7%] sm:pt-[5%]">
              <div className="relative aspect-square overflow-hidden rounded-t-xl bg-white shadow-[0_30px_70px_-20px_rgb(10_25_20/.5)] sm:aspect-[1600/900]">
              {VIEWS.map((v, i) => <img key={v.key} src={`/shots/${v.key}.webp`} width={2160} height={1350} loading="lazy" alt={`Dogear: ${v.text}`} aria-hidden={view !== i} className={cn('absolute inset-0 h-full w-full object-cover object-[55%_0] transition-opacity duration-300', view === i ? 'opacity-100' : 'opacity-0')} />)}
              </div>
            </motion.div>
          </div>
        </section>

        <section className="px-5 py-24 sm:px-8 sm:py-32">
          <div className="fit mx-auto max-w-[1160px]">
            <h2 className={H2}><FoldText text="Made so you can trust it." /></h2>
            <dl className="mt-12 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
              {DETAILS.map(([t, d], i) => <motion.div key={t} className="border-b border-r border-line px-7 pb-10 pt-7" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: EASE }}><dt className="font-display text-[17px] font-medium tracking-[-0.01em]">{t}</dt><dd className="mt-2 text-[15px] leading-relaxed text-muted">{d}</dd></motion.div>)}
            </dl>
          </div>
        </section>

        <section id="questions" className="scroll-mt-16 px-5 py-24 sm:px-8 sm:py-32">
          <div className="fit mx-auto grid max-w-[1160px] gap-10 lg:grid-cols-[1fr_1.4fr]">
            <h2 className={H2}><FoldText text="Questions" /></h2>
            <div>
              {FAQ.map(([q, a], i) => (
                <div key={q} className="border-b border-line-strong first:border-t">
                  <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-[17px] font-medium tracking-[-0.01em]">{q}<Plus size={20} className={cn('flex-none transition-transform duration-300', open === i && 'rotate-45')} /></button>
                  <div className={cn('grid transition-[grid-template-rows] duration-300', open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}><div className="overflow-hidden" inert={open !== i}><p className="max-w-[36em] pb-6 text-[16px] leading-relaxed text-muted">{a}</p></div></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0f1312] text-white">
        <div className="relative h-[520px] bg-[url(/scene/land.webp)] bg-cover bg-[50%_45%] sm:h-[680px]">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#fbfbfa_0,rgb(251_251_250/0)_26%,rgb(15_19_18/0)_55%,#0f1312_97%)]" />
          <div className="absolute inset-x-0 bottom-16 px-5 text-center">
            <p className="font-display text-[36px] font-medium leading-[1.05] tracking-[-0.035em] sm:text-[58px]"><FoldText text="Start with your next meeting." /></p>
            <button onClick={onGetStarted} className="btn mt-6 !h-10 !rounded-[10px] bg-white !px-[17px] !text-[14.5px] text-[#161613] hover:bg-white/90">Start free <ArrowRight size={16} /></button>
          </div>
        </div>
        <div className="fit mx-auto flex max-w-[1240px] flex-wrap justify-between gap-4 px-5 py-7 text-[14px] text-white/65 sm:px-8">
          <span>Dogear, by Karthik Uppari. MIT licence. Painting: Albert Bierstadt, Lake Lucerne, National Gallery of Art.</span>
          <span className="flex gap-6"><a href={REPO} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-white">Code <ArrowUpRight size={14} /></a><button onClick={onLogin} className="hover:text-white">Log in</button><a href="#questions" className="hover:text-white">Questions</a></span>
        </div>
      </footer>
    </div>
    </MotionConfig>
  );
}
