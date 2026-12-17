import Image from "next/image";
import Link from "next/link";
import { getSiteMessages } from "@/content/site";
import { privacyPath, termsPath } from "@/lib/i18n/locales";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/seo";
import {
  fillShareText,
  formatRecipeEuro,
  openInRiovUrl,
  type PublicRecipePreview,
} from "@/lib/recipeShare";
import { getRecipeShareMessages } from "@/lib/recipeShareMessages";

function formatQuantity(value: number): string {
  const rounded = Math.round(value * 1000) / 1000;
  return String(rounded);
}

function ingredientLine(quantity: number | undefined, unit: string | undefined, name: string): string {
  const amount = quantity === undefined ? "" : formatQuantity(quantity);
  return [amount, unit ?? "", name].filter((part) => part !== "").join(" ");
}

function ShareHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div className="topbar">
          <Link href="/" className="brand">
            <span className="logo-mark">
              <Image src="/logo.png" alt="" fill sizes="44px" className="object-cover" priority />
            </span>
            <span className="wordmark">Riov</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

function ShareFooter({ lang }: { lang: PublicRecipePreview["lang"] }) {
  const site = getSiteMessages(lang);
  return (
    <footer className="border-t border-line px-4 py-6">
      <div className="mx-auto flex max-w-lg justify-center gap-6 text-sm text-muted">
        <Link href={privacyPath(lang)} className="hover:text-accent">
          {site.footer.privacy}
        </Link>
        <Link href={termsPath(lang)} className="hover:text-accent">
          {site.footer.terms}
        </Link>
      </div>
    </footer>
  );
}

function StoreBadges({ lang }: { lang: PublicRecipePreview["lang"] }) {
  const site = getSiteMessages(lang);
  return (
    <div className="store-col items-center">
      <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="store-badge">
        <Image src="/google-play-badge.png" alt={site.hero.googlePlayAlt} fill sizes="192px" className="object-contain" />
      </a>
      <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="store-badge">
        <Image src="/app-store-badge.svg" alt={site.hero.appStoreAlt} fill sizes="192px" className="object-contain" />
      </a>
    </div>
  );
}

function Frame({ lang, children }: { lang: PublicRecipePreview["lang"]; children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-background">
      <ShareHeader />
      <main id="content" className="mx-auto w-full max-w-lg flex-1 px-4 py-6">
        {children}
      </main>
      <ShareFooter lang={lang} />
    </div>
  );
}

export function RecipeUnavailable({ lang }: { lang: PublicRecipePreview["lang"] }) {
  const t = getRecipeShareMessages(lang);
  return (
    <Frame lang={lang}>
      <h1 className="text-2xl font-bold text-heading text-balance">{t.unavailableTitle}</h1>
      <p className="mt-3 text-body">{t.unavailableBody}</p>
      <div className="mt-8 rounded-2xl border border-line bg-surface p-5 text-center">
        <h2 className="text-lg font-bold text-heading">{t.getApp}</h2>
        <div className="mt-4 flex justify-center">
          <StoreBadges lang={lang} />
        </div>
      </div>
    </Frame>
  );
}

export function RecipeSharePreview({ preview }: { preview: PublicRecipePreview }) {
  const t = getRecipeShareMessages(preview.lang);
  const openHref = openInRiovUrl(preview.id);
  return (
    <Frame lang={preview.lang}>
      {preview.imageUrl ? (
        // Public Storage URL. next/image would need a new remotePatterns entry.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={preview.imageUrl}
          alt={preview.name || "Riov"}
          className="mb-5 aspect-[4/3] w-full rounded-2xl bg-chip object-cover"
        />
      ) : null}
      <h1 className="text-3xl font-bold text-heading text-balance break-words">{preview.name}</h1>
      {preview.description ? (
        <p className="mt-3 whitespace-pre-wrap text-body">{preview.description}</p>
      ) : null}
      {preview.baseServings || preview.timeMinutes ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {preview.baseServings ? (
            <span className="rounded-full bg-chip px-3 py-1 text-sm font-semibold text-heading">
              {fillShareText(t.servings, { n: formatQuantity(preview.baseServings) })}
            </span>
          ) : null}
          {preview.timeMinutes ? (
            <span className="rounded-full bg-chip px-3 py-1 text-sm font-semibold text-heading">
              {preview.timeMinutes} min
            </span>
          ) : null}
        </div>
      ) : null}
      {preview.estimatedCostEur ? (
        <div className="mt-5">
          <p className="text-sm font-semibold text-heading">{t.approxCost}</p>
          <p className="mt-1 text-body">
            {fillShareText(t.approxTotal, { amount: formatRecipeEuro(preview.estimatedCostEur) })}
          </p>
          <p className="mt-1 text-sm text-muted">{t.spainPrices}</p>
        </div>
      ) : null}
      {preview.ingredients.length > 0 ? (
        <section className="mt-8">
          <h2 className="text-lg font-bold text-heading">{t.ingredients}</h2>
          <ul className="mt-3 list-disc space-y-1 ps-5 text-body">
            {preview.ingredients.map((item, index) => (
              <li key={`${item.name}-${index}`}>
                {ingredientLine(item.quantity, item.unit, item.name)}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {preview.firstSteps.length > 0 ? (
        <section className="mt-8">
          <h2 className="text-lg font-bold text-heading">{t.firstSteps}</h2>
          <ol className="mt-3 space-y-4">
            {preview.firstSteps.map((step, index) => (
              <li key={`${step.stepNumber}-${index}`}>
                <p className="font-semibold text-heading">
                  {step.stepNumber}. {step.title}
                </p>
                {step.text ? <p className="mt-1 whitespace-pre-wrap text-body">{step.text}</p> : null}
              </li>
            ))}
          </ol>
        </section>
      ) : null}
      <div className="mt-8 rounded-2xl border border-line bg-surface p-5 text-center">
        <h2 className="text-lg font-bold text-heading text-balance">{t.getFull}</h2>
        <a className="btn mt-4 w-full" href={openHref}>
          {t.openInApp}
        </a>
        <div className="mt-4 flex justify-center">
          <StoreBadges lang={preview.lang} />
        </div>
        <p className="mt-4 text-sm text-muted">{t.afterInstallHint}</p>
      </div>
    </Frame>
  );
}
