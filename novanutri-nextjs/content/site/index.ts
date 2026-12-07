import type { SiteLang } from "@/lib/i18n/locales";
import en, { type SiteMessages } from "./en";
import es from "./es";
import ca from "./ca";
import fr from "./fr";
import it from "./it";
import ro from "./ro";
import da from "./da";
import de from "./de";
import pt from "./pt";
import nl from "./nl";
import pl from "./pl";
import sv from "./sv";
import cs from "./cs";
import el from "./el";
import hu from "./hu";
import bg from "./bg";
import sk from "./sk";
import fi from "./fi";
import hr from "./hr";
import sl from "./sl";
import et from "./et";
import lv from "./lv";
import lt from "./lt";
import mt from "./mt";
import esUs from "./es-us";
import nb from "./nb";
import isIS from "./is";
import tr from "./tr";
import sq from "./sq";
import sr from "./sr";
import bs from "./bs";
import mk from "./mk";
import uk from "./uk";
import hi from "./hi";
import ru from "./ru";
import zh from "./zh";
import ar from "./ar";

export type { SiteMessages };

/**
 * Marketing-site copy, one module per language, same shape as `en.ts`.
 * A new page (including the in-progress brands page) should add its keys
 * here and read them with `getSiteMessages` or `useSiteMessages`.
 * The header selector and the saved language apply without further wiring
 * on any route rendered through `AppShell`.
 */
const MESSAGES: Record<SiteLang, SiteMessages> = { en, es, ca, fr, it, ro, da, de, pt, nl, pl, sv, cs, el, hu, bg, sk, fi, hr, sl, et, lv, lt, mt, "es-us": esUs, nb, is: isIS, tr, sq, sr, bs, mk, uk, hi, ru, zh, ar };

export function getSiteMessages(lang: SiteLang): SiteMessages {
  return MESSAGES[lang];
}
