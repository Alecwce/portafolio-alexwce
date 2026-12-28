<script lang="ts">
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  CircleAlert,
  Clock,
  Flame,
  Inbox,
  Layers,
  LockKeyhole,
  MessageCircle,
  Minus,
  Plus,
  QrCode,
  SquareTerminal,
  Workflow,
} from '@lucide/svelte';
import { dishes, slides, tableStates, tables } from '../lib/data';
import { t, tr } from '../lib/i18n.svelte';
import Modal from './Modal.svelte';

let index = $state(0);
let slide = $derived(slides[index]);
let draft: Modal;
let quantities = $state(dishes.map(() => 1));
let total = $derived(dishes.reduce((sum, dish, i) => sum + dish.price * quantities[i], 0));
const price = (amount: number) => `S/ ${amount.toFixed(2)}`;
let orderText = $derived(
  [
    `${t('orderIntro')} · ${t('table')} 04`,
    ...dishes.flatMap((dish, i) => (quantities[i] ? [`${quantities[i]} × ${tr(dish.name)}`] : [])),
    `Total · ${price(total)}`,
  ].join('\n'),
);

let selected = $state(0);
let start = $state(540);
let duration = $state(30);
const appointment = { from: 600, to: 660 };
const time = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
const overlaps = (minutes: number, length: number) =>
  minutes < appointment.to && minutes + length > appointment.from;
let conflict = $derived(overlaps(start, duration));
</script>

<div class="stage min-w-0">
  <div
    class="tabs"
    role="group"
    aria-label={t('showcase')}
    style:--active={index}
    style:--count={slides.length}
  >
    {#each slides as item, i}
      <button type="button" aria-pressed={index === i} onclick={() => (index = i)}>
        <item.icon size={17} />{tr(item.title)}
      </button>
    {/each}
  </div>
  {#key slide.id}
    <div class="scene">
      {#if slide.id === 'gastro'}
        <div class="banner flex flex-col justify-center items-start gap-2">
          <h2 class="flex items-center gap-2">
            <Flame size={26} color="#ff9e43" fill="#f26920" />Brasas del Valle
          </h2>
          <span class="flex items-center gap-2 text-sm">
            <QrCode size={16} />{t('qr')} · {t('table')} 04
          </span>
        </div>
        <div class="menu">
          {#each dishes as dish, i}
            <div class="dish flex items-center">
              <img width="58" height="54" src={'/brand/' + dish.img + '.webp'} alt="" />
              <div class="grow">
                <strong>{tr(dish.name)}</strong>
                <div class="muted text-sm mt-1">{price(dish.price)}</div>
              </div>
              <div class="stepper flex items-center">
                <button
                  type="button"
                  disabled={!quantities[i]}
                  aria-label={t('remove') + ' ' + tr(dish.name)}
                  onclick={() => quantities[i]--}
                >
                  <Minus size={15} />
                </button>
                <span>{quantities[i]}</span>
                <button
                  type="button"
                  disabled={quantities[i] >= 99}
                  aria-label={t('add') + ' ' + tr(dish.name)}
                  onclick={() => quantities[i]++}
                >
                  <Plus size={15} />
                </button>
              </div>
            </div>
          {/each}
          <div class="checkout flex items-center justify-between gap-1">
            <div aria-live="polite"><span class="muted">Total</span> <b>{price(total)}</b></div>
            <button
              type="button"
              class="order"
              onclick={() => draft.open()}
              title={total ? orderText : t('empty')}
              aria-haspopup="dialog"
            >
              <MessageCircle size={17} />{t('order')}
            </button>
          </div>
        </div>
      {:else if slide.id === 'nightlife'}
        <div class="lounge preview">
          <h2>NOCTIS</h2>
          <p>{t('floor')} · Lounge</p>
          <div class="plan grid grid-cols-4 gap-4">
            {#each tables as status, i}
              <button
                class={status}
                type="button"
                aria-pressed={selected === i}
                aria-label={'M0' + (i + 1) + ' · ' + t('table') + ' ' + (i + 1) + ' · ' + t(status)}
                onclick={() => (selected = i)}
              >
                {'M0' + (i + 1)}
              </button>
            {/each}
          </div>
          <div class="flex justify-center gap-4 text-sm">
            {#each tableStates as status}
              <span class={status}>{t(status)}</span>
            {/each}
          </div>
          <p aria-live="polite">{t('table')} {selected + 1} · {t(tables[selected])}</p>
        </div>
      {:else if slide.id === 'dental'}
        <div class="preview" role="group" aria-label={t('booking')}>
          <h2 class="flex items-center gap-3"><CalendarDays class="accent" />Aura Dental Pro</h2>
          <div class="flex gap-2 items-center">
            <Clock size={16} />{t('busy')} · {time(appointment.from)} – {time(appointment.to)}
          </div>
          <div class="flex items-center gap-2" role="group" aria-label={t('duration')}>
            {t('duration')}
            {#each [30, 60, 90] as length}
              <button
                type="button"
                aria-pressed={duration === length}
                onclick={() => (duration = length)}
              >
                {length} min
              </button>
            {/each}
          </div>
          <div class="grid grid-cols-4 gap-2" role="group" aria-label={t('slot')}>
            {#each [540, 570, 600, 630, 660, 690, 720, 750] as minutes}
              <button
                type="button"
                class={{ blocked: overlaps(minutes, duration) }}
                aria-pressed={start === minutes}
                onclick={() => (start = minutes)}
              >
                {time(minutes)}
              </button>
            {/each}
          </div>
          <div class={['flex items-center gap-2 accent', { conflict }]} aria-live="polite">
            {#if conflict}<CircleAlert size={18} />{t('conflict')}{:else}<Check size={18} />{t(
                'available',
              )} · {time(start)} – {time(start + duration)}{/if}
          </div>
        </div>
      {:else}
        <div class="workspace preview grid-paper">
          <h2>WebOS & Tahoe</h2>
          <div class="window mono">
            <div class="flex gap-2 items-center"><SquareTerminal size={18} />Agent Harness</div>
            <div class="flex">
              <ul class="grid gap-4">
                <li><Inbox size={15} />{t('inbox')}</li>
                <li><Workflow size={15} />{t('follow')}</li>
                <li><Layers size={15} />{t('templates')}</li>
              </ul>
              <div class="code">
                <span class="accent">$</span> tmux attach<br /><br />WebOS · Svelte 5<br />Rust ·
                Axum · Tokio<br /><br />Tahoe · Kotlin + Rust
              </div>
            </div>
          </div>
        </div>
      {/if}
      <div class="bottom flex items-center justify-between">
        {#if slide.liveUrl}
          <span class="mono muted inline-flex items-center gap-2">
            <i class="dot"></i>{new URL(slide.liveUrl).hostname}
          </span>
          <a class="link" href={slide.liveUrl} target="_blank" rel="noreferrer">
            {t('openDemo')}<ArrowUpRight size={17} />
          </a>
        {:else}
          <span class="badge"><LockKeyhole size={14} />{t('privatePreview')}</span>
        {/if}
      </div>
    </div>
  {/key}
</div>
<Modal bind:this={draft} label={t('draft')}>
  <p class="whitespace-pre-line">{total ? orderText : t('empty')}</p>
  <p class="muted mt-5 text-sm">{t('preview')}</p>
</Modal>

<style>
  .stage {
    --pad: clamp(18px, 1.9vw, 28px);
    border: 1px solid var(--edge);
    border-radius: 20px;
    background: var(--surface);
    overflow: hidden;
    isolation: isolate;
    box-shadow:
      0 0 0 6px light-dark(#ffffff64, #7cbaff0a),
      0 30px 70px -18px light-dark(#17345635, #010311bf),
      inset 0 1px 0 #ffffff0f;
  }
  .tabs {
    background: linear-gradient(125deg, var(--raised), transparent);
  }
  .tabs button {
    min-height: 60px;
  }
  .banner {
    position: relative;
    overflow: hidden;
    padding-inline: var(--pad);
    height: clamp(116px, 10.1vw, 148px);
    background:
      linear-gradient(90deg, #080706bf, #08070673 40%, transparent 65%),
      url('/brand/brasas.webp') center 55% / cover;
    color: white;
  }
  .banner h2 {
    font-size: clamp(1.35rem, 2vw, 1.75rem);
  }
  .menu,
  .bottom {
    padding-inline: var(--pad);
  }
  .dish {
    padding: 16px 0;
    gap: 15px;
    border-bottom: 1px solid var(--line);
    font-size: 1rem;
    line-height: 1.3;
  }
  .dish img {
    object-fit: cover;
    border-radius: 10px;
    height: 54px;
  }
  .stepper {
    border: 1px solid var(--edge);
    border-radius: 10px;
    font-size: 0.94rem;
    overflow: hidden;
  }
  .stepper button {
    display: grid;
    place-items: center;
    width: 35px;
    height: 35px;
  }
  .stepper button:hover:not(:disabled) {
    background: var(--tint);
    color: var(--accent);
  }
  .stepper span {
    min-width: 24px;
    text-align: center;
  }
  .checkout {
    padding-block: 19px;
  }
  .checkout b {
    font: 650 1.28rem var(--display);
    letter-spacing: -0.035em;
    margin-left: 6px;
  }
  .order {
    display: flex;
    align-items: center;
    gap: 8px;
    background: light-dark(#e4f7ef, #10312e);
    border: 1px solid light-dark(#98caba, #1b554b);
    color: var(--live);
    font-size: 0.9rem;
    font-weight: 600;
    min-height: 40px;
    padding: 0 14px;
    border-radius: 9px;
  }
  .order:hover {
    border-color: var(--live);
  }
  .bottom {
    min-height: 58px;
    border-top: 1px solid var(--line);
    background: light-dark(#f6faff, #0a111f);
  }
  .preview {
    min-height: calc(clamp(116px, 10.1vw, 148px) + 252px);
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    padding: 12px var(--pad);
    color: var(--sub);
  }
  .preview h2 {
    font-size: 1.6rem;
    color: var(--ink);
  }
  .preview button {
    padding: 9px;
    border: 1px solid var(--edge);
    border-radius: 8px;
    font-size: 0.88rem;
  }
  .preview button:hover,
  .preview button[aria-pressed='true'] {
    border-color: var(--accent);
    background: var(--tint);
    color: var(--accent);
  }
  .blocked {
    text-decoration: line-through;
  }
  .conflict,
  .taken {
    color: light-dark(#9c1e3d, #ff91ab);
  }
  .free {
    color: var(--live);
  }
  .reserved {
    color: light-dark(#733a04, #f9c67f);
  }
  .lounge {
    background: radial-gradient(ellipse at 50% 0%, #8b50ec29, transparent);
    text-align: center;
  }
  .lounge h2 {
    letter-spacing: 0.3em;
    font-weight: 500;
  }
  .plan {
    padding: 18px 0;
    row-gap: 26px;
  }
  .plan button {
    font-family: var(--font-mono);
    height: 56px;
    position: relative;
    border-radius: 18px;
    border-color: currentColor;
  }
  .plan button::before,
  .plan button::after {
    position: absolute;
    content: '';
    width: 40%;
    height: 4px;
    background: currentColor;
    left: 30%;
    top: -7px;
    border-radius: 4px;
  }
  .plan button::after {
    top: auto;
    bottom: -7px;
  }
  .plan button[aria-pressed='true'] {
    outline: 1px solid var(--accent);
    outline-offset: 3px;
  }
  .window {
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 12px 36px var(--soft);
    border: 1px solid var(--edge);
    background: var(--canvas);
  }
  .window > div:first-child {
    padding: 12px 18px;
    background: var(--raised);
  }
  .window ul,
  .code {
    padding: 22px 16px;
  }
  .window li {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .window ul {
    background: var(--surface);
    border-right: 1px solid var(--line);
  }
  @media (prefers-reduced-motion: no-preference) {
    .scene {
      animation: switch 0.36s ease-out;
    }
    @keyframes switch {
      from {
        opacity: 0.35;
        transform: translateY(6px) scale(0.99);
      }
    }
    .banner::after {
      content: '';
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: linear-gradient(110deg, transparent 35%, #fff1, transparent 65%);
      animation: sheen 9s ease-in-out infinite;
    }
    @keyframes sheen {
      0%,
      68% {
        transform: translateX(-100%);
      }
      92%,
      100% {
        transform: translateX(100%);
      }
    }
  }
  @media (max-width: 1199px) {
    .tabs button {
      font-size: 0.8rem;
      gap: 4px;
    }
  }
  @media (max-width: 540px) {
    .stage {
      --pad: 15px;
      border-radius: 15px;
    }
    .tabs button {
      flex-direction: column;
      font-size: 0.73rem;
    }
    .banner {
      height: 105px;
      background-image:
        linear-gradient(90deg, #080706e6, #08070696 48%, transparent 80%), url('/brand/brasas.webp');
    }
    .banner h2 {
      font-size: 1.25rem;
    }
    .dish {
      font-size: 0.86rem;
      gap: 9px;
      padding: 13px 0;
    }
    .dish img {
      width: 42px;
      height: 43px;
    }
    .stepper button {
      width: 29px;
      height: 32px;
    }
    .stepper span {
      min-width: 19px;
    }
    .checkout {
      padding-block: 14px;
      font-size: 0.8rem;
    }
    .checkout b {
      display: block;
      margin: 0;
      font-size: 1.06rem;
    }
    .order {
      font-size: 0.8rem;
      padding: 0 9px;
      gap: 5px;
    }
    .mono {
      font-size: clamp(0.58rem, 2.65vw, 0.75rem);
    }
    .bottom {
      min-height: 50px;
    }
    .bottom a {
      font-size: 0.78rem;
    }
    .preview {
      font-size: 0.85rem;
      min-height: 327px;
    }
    .preview button {
      font-size: 0.78rem;
      padding: 8px 5px;
    }
    .window ul,
    .code {
      padding: 14px 7px;
    }
  }
  @media (max-width: 370px) {
    .dish img {
      display: none;
    }
    .bottom .dot {
      display: none;
    }
    .bottom {
      padding-inline: 10px;
    }
    .bottom a {
      font-size: 0.72rem;
    }
  }
</style>
