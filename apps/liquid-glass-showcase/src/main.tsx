import { StrictMode, useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import { sampleLightHue } from "chronochrome";
import { liquidGlassVars } from "@chronochrome/liquid-glass";
import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassCard,
  GlassStyles,
  GlassTabs,
} from "./vendor/liquid-glass";
import { RangeSlider } from "./vendor/liquid-glass/controls/RangeSlider";
import { Switch } from "./vendor/liquid-glass/controls/Switch";
import "./style.css";

const locations = [
  { name: "Москва", timeZone: "Europe/Moscow", latitude: 55.75, longitude: 37.62 },
  { name: "Рейкьявик", timeZone: "Atlantic/Reykjavik", latitude: 64.15, longitude: -21.94 },
  { name: "Токио", timeZone: "Asia/Tokyo", latitude: 35.68, longitude: 139.69 },
  { name: "Кейптаун", timeZone: "Africa/Johannesburg", latitude: -33.92, longitude: 18.42 },
  { name: "Сан-Франциско", timeZone: "America/Los_Angeles", latitude: 37.77, longitude: -122.42 },
];

const phases = {
  night: "Ночь",
  dawn: "Рассвет",
  morning: "Утро",
  zenith: "Полдень",
  day: "День",
  sunset: "Закат",
  dusk: "Сумерки",
};

const catalog = [
  ["GlassButton", "Кнопка", "button"],
  ["GlassActionButton", "Действие с индикатором результата", "action-button"],
  ["GlassTabs", "Переключатель режима", "tabs"],
  ["GlassBadge", "Метка", "badge"],
  ["GlassSlideToConfirm", "Подтверждение жестом", "slide-to-confirm"],
  ["GlassCard", "Карточка", "card"],
  ["GlassButtonGroup", "Группа кнопок", "button-group"],
  ["RangeSlider", "Ползунок", "slider"],
  ["Switch", "Переключатель", "switch"],
  ["Checkbox", "Флажок", "checkbox"],
  ["GlassSelect", "Выбор значения", "select"],
  ["GlassDropdownMenu", "Выпадающее меню", "dropdown-menu"],
  ["GlassPopover", "Всплывающая панель", "popover"],
  ["GlassMenu", "Меню", "menu"],
  ["GlassSearch", "Поиск", "search"],
  ["GlassDialog", "Диалог", "dialog"],
  ["GlassAccordion", "Сворачиваемые секции", "accordion"],
  ["GlassToaster", "Уведомления", "toast"],
  ["sweepPage", "Переход между экранами", "sweep"],
];

const formatTime = (minute: number) =>
  [Math.floor(minute / 60), minute % 60].map((n) => String(n).padStart(2, "0")).join(":");

function Showcase() {
  const [date, setDate] = useState("2026-12-07");
  const [minute, setMinute] = useState(16 * 60 + 30);
  const [city, setCity] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [mode, setMode] = useState("color");
  const [level, setLevel] = useState(65);
  const [enabled, setEnabled] = useState(true);
  const location = locations[city];
  // Noon UTC lands on the selected civil date in all showcase presets.
  const snapshot = sampleLightHue({
    ...location,
    at: new Date(date + "T12:00:00Z"),
    hourOverride: minute / 60,
    hourMode: "solar",
    includeArcs: true,
    arcHeight: 162,
    locale: "ru",
  });
  const arcs = snapshot.arcs!;
  const style = {
    ...liquidGlassVars(snapshot),
    "--accent": snapshot.accent.hex,
  } as CSSProperties;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setMinute((value) => (value + 15) % 1440), 160);
    return () => window.clearInterval(timer);
  }, [playing]);

  function moveTo(value: number) {
    setPlaying(false);
    setMinute(value);
  }

  return (
    <main style={style} className="shell dark">
      <GlassStyles />
      <header className="masthead">
        <a href="#observatory" className="brand">
          <span aria-hidden="true" />
          Chronochrome
        </a>
        <a href="#catalog" className="jump">
          Компоненты ↓
        </a>
      </header>
      <section className="intro" aria-labelledby="title">
        <h1 id="title">
          Chronochrome <em>×</em>
          <br /> Liquid Glass
        </h1>
        <p>
          Цвет стекла меняется вместе с местным временем. Выберите город и дату или запустите сутки,
          чтобы увидеть переходы.
        </p>
      </section>
      <section id="observatory" className="observatory" aria-label="Виджет Chronochrome">
        <div className="sky">
          <div className="readout">
            <div>
              <p className="phase">{phases[snapshot.phase]}</p>
              <time>{formatTime(minute)}</time>
            </div>
            <div className="chip">
              <i aria-hidden="true" />
              <code>{snapshot.accent.hex.toUpperCase()}</code>
            </div>
          </div>
          <svg
            className="chart"
            viewBox={arcs.viewBox}
            aria-label="Траектории Солнца и Луны"
            role="img"
          >
            <path d={`M 0 ${arcs.horizonY} H ${arcs.width}`} className="horizon" />
            <path d={arcs.moonPath} className="moon-path" />
            <path d={arcs.sunPath} className="sun-path" />
            <circle cx={arcs.moon.x} cy={arcs.moon.y} r="3" className="moon" />
            <circle cx={arcs.sun.x} cy={arcs.sun.y} r="5" className="sun" />
          </svg>
          <div className="axis">
            <span>00:00</span>
            <span>06:00</span>
            <span>12:00</span>
            <span>18:00</span>
            <span>24:00</span>
          </div>
        </div>
        <div className="controls">
          <label>
            Дата
            <input
              type="date"
              value={date}
              onChange={(e) => e.target.value && setDate(e.target.value)}
            />
          </label>
          <label>
            Локация
            <select value={city} onChange={(e) => setCity(Number(e.target.value))}>
              {locations.map((place, index) => (
                <option value={index} key={place.name}>
                  {place.name}
                </option>
              ))}
            </select>
          </label>
          <label className="time-control">
            Местное время
            <input
              type="range"
              min="0"
              max="1439"
              step="1"
              value={minute}
              aria-valuetext={formatTime(minute)}
              onChange={(e) => moveTo(e.target.valueAsNumber)}
            />
          </label>
          <GlassButton material="clear" type="button" onClick={() => setPlaying((value) => !value)}>
            {playing ? "Пауза" : "Проиграть сутки"}
          </GlassButton>
          <div className="location">
            {location.timeZone} · {location.latitude}°, {location.longitude}°
          </div>
        </div>
      </section>
      <section className="examples" aria-labelledby="examples-title">
        <h2 id="examples-title">Живые образцы</h2>
        <div className="sample-grid">
          <GlassCard className="sample" optics={{ tintColor: snapshot.accent.hex }}>
            <h3>Режим редактора</h3>
            <GlassTabs
              aria-label="Режим редактора"
              value={mode}
              onValueChange={setMode}
              options={[
                { value: "color", label: "Цвет" },
                { value: "depth", label: "Глубина" },
              ]}
            />
          </GlassCard>
          <GlassCard className="sample" optics={{ tintColor: snapshot.accent.hex }}>
            <h3>Время суток</h3>
            <GlassButtonGroup aria-label="Время суток">
              <GlassButtonGroupItem onClick={() => moveTo(360)}>Утро</GlassButtonGroupItem>
              <GlassButtonGroupItem onClick={() => moveTo(720)}>День</GlassButtonGroupItem>
              <GlassButtonGroupItem onClick={() => moveTo(1200)}>Вечер</GlassButtonGroupItem>
            </GlassButtonGroup>
          </GlassCard>
          <GlassCard className="sample" optics={{ tintColor: snapshot.accent.hex }}>
            <h3>Уровень и переключатель</h3>
            <RangeSlider
              min={0}
              max={100}
              label="Уровень"
              value={level}
              onChange={setLevel}
              color={snapshot.accent.hex}
              theme="dark"
            />
            <Switch
              checked={enabled}
              onChange={setEnabled}
              label="Акцент"
              color={snapshot.accent.hex}
              theme="dark"
            />
          </GlassCard>
        </div>
      </section>
      <section id="catalog" aria-labelledby="catalog-title">
        <h2 id="catalog-title">Все компоненты</h2>
        <ul className="catalog">
          {catalog.map(([name, description, slug]) => (
            <li key={name}>
              <a href={`https://liquidglass.onemorethink.dev/docs/${slug}.md`}>
                <code>{name}</code>
                <span>{description}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <footer>
        <code>@chronochrome/liquid-glass</code>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Showcase />
  </StrictMode>,
);
