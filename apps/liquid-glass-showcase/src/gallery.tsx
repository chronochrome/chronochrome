import { useState, type ReactNode } from "react";
import {
  GlassActionButton,
  GlassBadge,
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassCard,
  GlassSlideToConfirm,
  GlassTabs,
} from "./vendor/liquid-glass";
import { Checkbox } from "./vendor/liquid-glass/controls/Checkbox";
import { RangeSlider } from "./vendor/liquid-glass/controls/RangeSlider";
import { Switch } from "./vendor/liquid-glass/controls/Switch";
import {
  GlassAccordion,
  GlassAccordionList,
  GlassAccordionItem,
  GlassAccordionTrigger,
  GlassAccordionContent,
} from "./vendor/liquid-glass/glass-accordion";
import {
  GlassDialog,
  GlassDialogTrigger,
  GlassDialogContent,
  GlassDialogTitle,
  GlassDialogDescription,
  GlassDialogClose,
  GlassDialogFooter,
} from "./vendor/liquid-glass/glass-dialog";
import {
  GlassDropdownMenu,
  GlassDropdownMenuTrigger,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
} from "./vendor/liquid-glass/glass-dropdown-menu";
import { GlassInput } from "./vendor/liquid-glass/glass-input";
import {
  GlassMenu,
  GlassMenuTrigger,
  GlassMenuContent,
  GlassMenuItem,
} from "./vendor/liquid-glass/glass-menu";
import {
  GlassPopover,
  GlassPopoverTrigger,
  GlassPopoverContent,
  GlassPopoverTitle,
  GlassPopoverDescription,
  GlassPopoverClose,
} from "./vendor/liquid-glass/glass-popover";
import { GlassSearch } from "./vendor/liquid-glass/glass-search";
import { GlassSelect } from "./vendor/liquid-glass/glass-select";
import { createToaster, GlassToaster } from "./vendor/liquid-glass/glass-toast";

const modes = [
  { value: "color", label: "Цвет" },
  { value: "depth", label: "Глубина" },
];
const frames = [
  { value: "snow", label: "Снежная дорога" },
  { value: "forest", label: "Лесная тропа" },
  { value: "night", label: "Ночное небо" },
];
const searchLayers = [{ value: "frames", label: "Снимки", items: frames }];
const delay = () => new Promise<void>((resolve) => window.setTimeout(resolve, 650));

function Tile({
  name,
  slug,
  accent,
  children,
}: {
  name: string;
  slug: string;
  accent: string;
  children: (tint?: string) => ReactNode;
}) {
  return (
    <article className="demo-tile" aria-label={name}>
      <header>
        <h3>
          <code>{name}</code>
        </h3>
        <a
          href={`https://liquidglass.onemorethink.dev/docs/${slug}`}
          target="_blank"
          rel="noreferrer"
          aria-label={`Документация ${name}`}
        >
          ↗
        </a>
      </header>
      <div className="demo-pair">
        <section className="demo-variant demo-original" aria-label="Liquid Glass">
          <h4>Liquid Glass</h4>
          <div className="demo-stage">{children()}</div>
        </section>
        <section className="demo-variant" aria-label="Chronochrome">
          <h4>Chronochrome</h4>
          <div className="demo-stage">{children(accent)}</div>
        </section>
      </div>
    </article>
  );
}

function ToastExample({ tint }: { tint?: string }) {
  const [toaster] = useState(() => createToaster());

  return (
    <>
      <GlassButton onClick={() => toaster("Правки сохранены")}>Уведомление</GlassButton>
      <GlassToaster
        toaster={toaster}
        title="Уведомления"
        optics={tint ? { tintColor: tint } : undefined}
      />
    </>
  );
}

export function Gallery({ accent, moveTo }: { accent: string; moveTo: (minute: number) => void }) {
  const [mode, setMode] = useState("color");
  const [level, setLevel] = useState(65);
  const [enabled, setEnabled] = useState(true);
  const [checked, setChecked] = useState(false);
  const [frame, setFrame] = useState<string | null>(null);
  const [found, setFound] = useState("");
  const [alternate, setAlternate] = useState(false);
  const [toast] = useState(() => createToaster());
  const notify = (title: string) => toast(title);
  return (
    <section id="catalog" aria-labelledby="catalog-title">
      <h2 id="catalog-title">Компоненты Liquid Glass</h2>
      <GlassToaster toaster={toast} title="Уведомления" />
      <div className="demo-grid">
        <Tile name="GlassTabs" slug="tabs" accent={accent}>
          {() => (
            <>
              <GlassTabs
                aria-label="Режим редактора"
                value={mode}
                onValueChange={setMode}
                options={modes}
              />
            </>
          )}
        </Tile>
        <Tile name="GlassButton" slug="button" accent={accent}>
          {() => (
            <>
              <GlassButton onClick={() => notify("Снимок добавлен")}>Добавить снимок</GlassButton>
            </>
          )}
        </Tile>
        <Tile name="GlassButtonGroup" slug="button-group" accent={accent}>
          {() => (
            <>
              <GlassButtonGroup aria-label="Время суток">
                <GlassButtonGroupItem onClick={() => moveTo(360)}>Утро</GlassButtonGroupItem>
                <GlassButtonGroupItem onClick={() => moveTo(720)}>День</GlassButtonGroupItem>
                <GlassButtonGroupItem onClick={() => moveTo(1200)}>Вечер</GlassButtonGroupItem>
              </GlassButtonGroup>
            </>
          )}
        </Tile>
        <Tile name="RangeSlider" slug="slider" accent={accent}>
          {(tint) => (
            <>
              <RangeSlider
                label="Интенсивность"
                value={level}
                onChange={setLevel}
                color={tint}
                theme="dark"
                showValue
              />
            </>
          )}
        </Tile>
        <Tile name="Switch" slug="switch" accent={accent}>
          {(tint) => (
            <>
              <Switch
                checked={enabled}
                onChange={setEnabled}
                label="Показать наложение"
                color={tint}
                theme="dark"
              />
            </>
          )}
        </Tile>
        <Tile name="Checkbox" slug="checkbox" accent={accent}>
          {(tint) => (
            <>
              <Checkbox
                checked={checked}
                onChange={setChecked}
                label="Сохранить метаданные"
                color={tint}
                theme="dark"
              />
            </>
          )}
        </Tile>
        <Tile name="GlassSelect" slug="select" accent={accent}>
          {() => (
            <>
              <GlassSelect
                label="Снимок"
                placeholder="Выбрать снимок"
                value={frame}
                onValueChange={setFrame}
                options={frames}
              />
            </>
          )}
        </Tile>
        <Tile name="GlassDropdownMenu" slug="dropdown-menu" accent={accent}>
          {() => (
            <>
              <GlassDropdownMenu>
                <GlassDropdownMenuTrigger>Действия ▾</GlassDropdownMenuTrigger>
                <GlassDropdownMenuContent>
                  <GlassDropdownMenuItem onClick={() => notify("Переименование выбрано")}>
                    Переименовать
                  </GlassDropdownMenuItem>
                  <GlassDropdownMenuItem onClick={() => notify("Снимок продублирован")}>
                    Дублировать
                  </GlassDropdownMenuItem>
                </GlassDropdownMenuContent>
              </GlassDropdownMenu>
            </>
          )}
        </Tile>
        <Tile name="GlassMenu" slug="menu" accent={accent}>
          {() => (
            <>
              <GlassMenu>
                <GlassMenuTrigger aria-label="Меню снимка">•••</GlassMenuTrigger>
                <GlassMenuContent>
                  <GlassMenuItem onClick={() => notify("Добавлено в избранное")}>
                    В избранное
                  </GlassMenuItem>
                  <GlassMenuItem onClick={() => notify("Снимок отправлен в архив")}>
                    В архив
                  </GlassMenuItem>
                </GlassMenuContent>
              </GlassMenu>
            </>
          )}
        </Tile>
        <Tile name="GlassPopover" slug="popover" accent={accent}>
          {() => (
            <>
              <GlassPopover>
                <GlassPopoverTrigger>О снимке</GlassPopoverTrigger>
                <GlassPopoverContent>
                  <GlassPopoverTitle>Снежная дорога</GlassPopoverTitle>
                  <GlassPopoverDescription>Light L16 · 28 мм · RAW</GlassPopoverDescription>
                  <GlassPopoverClose>Закрыть</GlassPopoverClose>
                </GlassPopoverContent>
              </GlassPopover>
            </>
          )}
        </Tile>
        <Tile name="GlassSearch" slug="search" accent={accent}>
          {(tint) => (
            <>
              <GlassSearch
                optics={tint ? { tintColor: tint } : undefined}
                label="Поиск снимков"
                placeholder={found || "Поиск снимков"}
                layers={searchLayers}
                onAction={(item) => setFound(item.label)}
              />
            </>
          )}
        </Tile>
        <Tile name="GlassInput" slug="input" accent={accent}>
          {() => (
            <>
              <GlassInput aria-label="Название альбома" placeholder="Название альбома" />
            </>
          )}
        </Tile>
        <Tile name="GlassDialog" slug="dialog" accent={accent}>
          {(tint) => (
            <>
              <GlassDialog>
                <GlassDialogTrigger>Настройки экспорта</GlassDialogTrigger>
                <GlassDialogContent optics={tint ? { tintColor: tint } : undefined}>
                  <GlassDialogTitle>Экспорт снимка</GlassDialogTitle>
                  <GlassDialogDescription>JPEG · исходное разрешение</GlassDialogDescription>
                  <GlassDialogFooter>
                    <GlassDialogClose>Отмена</GlassDialogClose>
                    <GlassDialogClose onClick={() => notify("Экспорт добавлен в очередь")}>
                      В очередь
                    </GlassDialogClose>
                  </GlassDialogFooter>
                </GlassDialogContent>
              </GlassDialog>
            </>
          )}
        </Tile>
        <Tile name="GlassAccordion" slug="accordion" accent={accent}>
          {(tint) => (
            <>
              <GlassAccordion className="w-full" optics={tint ? { tintColor: tint } : undefined}>
                <GlassAccordionList aria-label="Сведения о кадре">
                  <GlassAccordionItem value="camera">
                    <GlassAccordionTrigger>Камера</GlassAccordionTrigger>
                    <GlassAccordionContent>Light L16 · 28 мм</GlassAccordionContent>
                  </GlassAccordionItem>
                  <GlassAccordionItem value="file">
                    <GlassAccordionTrigger>Файл</GlassAccordionTrigger>
                    <GlassAccordionContent>L16_00416.lri</GlassAccordionContent>
                  </GlassAccordionItem>
                </GlassAccordionList>
              </GlassAccordion>
            </>
          )}
        </Tile>
        <Tile name="GlassToaster" slug="toast" accent={accent}>
          {(tint) => (
            <>
              <ToastExample tint={tint} />
            </>
          )}
        </Tile>
        <Tile name="GlassBadge" slug="badge" accent={accent}>
          {(tint) => (
            <>
              <GlassBadge dotColor={tint}>RAW</GlassBadge>
            </>
          )}
        </Tile>
        <Tile name="GlassCard" slug="card" accent={accent}>
          {(tint) => (
            <>
              <GlassCard className="photo-info" optics={{ tintColor: tint }}>
                <strong>Снежная дорога</strong>
                <span>Light L16 · 28 мм</span>
              </GlassCard>
            </>
          )}
        </Tile>
        <Tile name="GlassSlideToConfirm" slug="slide-to-confirm" accent={accent}>
          {() => (
            <>
              <GlassSlideToConfirm
                size="sm"
                onConfirm={delay}
                pendingLabel="Отправка"
                successLabel="Готово"
                resetAfter={2000}
              >
                Сдвиньте для экспорта
              </GlassSlideToConfirm>
            </>
          )}
        </Tile>
        <Tile name="GlassActionButton" slug="action-button" accent={accent}>
          {() => (
            <>
              <GlassActionButton
                onAction={delay}
                pendingLabel="Сохранение"
                successLabel="Готово"
                resetAfter={2000}
              >
                Сохранить
              </GlassActionButton>
            </>
          )}
        </Tile>
        <Tile name="sweepPage" slug="sweep" accent={accent}>
          {(tint) => (
            <>
              <GlassActionButton
                onAction={delay}
                pendingLabel="Загрузка"
                successLabel="Готово"
                resetAfter={1000}
                sweep={{
                  from: "center",
                  colors: tint ? ["#191b27", tint, tint, "#ffffff"] : undefined,
                  change: () => setAlternate((value) => !value),
                }}
              >
                {alternate ? "Вернуться к снимку" : "Следующий снимок"}
              </GlassActionButton>
            </>
          )}
        </Tile>
      </div>
    </section>
  );
}
