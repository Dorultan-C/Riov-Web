#!/usr/bin/env python3
# Regenerates content/privacy/*.ts from content/privacy/src/*.md (pip install markdown).
import markdown, re, json, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'content' / 'privacy' / 'src'
META = {
  'en': {'htmlLang':'en','title':'Privacy Policy','policyTitle':'Riov Privacy Policy','lastUpdated':'Last updated: 18 November 2026','version':'Version 2.5','languageName':'English','path':''},
  'es': {'htmlLang':'es','title':'Política de privacidad','policyTitle':'Política de privacidad de Riov','lastUpdated':'Última actualización: 18 de noviembre de 2026','version':'Versión 2.5','languageName':'Español','path':'es'},
  'ca': {'htmlLang':'ca','title':'Política de privadesa','policyTitle':'Política de privadesa de Riov','lastUpdated':'Darrera actualització: 18 de novembre de 2026','version':'Versió 2.5','languageName':'Català','path':'ca'},
  'fr': {'htmlLang':'fr','title':'Politique de confidentialité','policyTitle':'Politique de confidentialité de Riov','lastUpdated':'Dernière mise à jour : 18 novembre 2026','version':'Version 2.5','languageName':'Français','path':'fr'},
  'it': {'htmlLang':'it','title':'Informativa sulla privacy','policyTitle':'Informativa sulla privacy di Riov','lastUpdated':'Ultimo aggiornamento: 18 novembre 2026','version':'Versione 2.5','languageName':'Italiano','path':'it'},
  'ro': {'htmlLang':'ro','title':'Politică de confidențialitate','policyTitle':'Politica de confidențialitate Riov','lastUpdated':'Ultima actualizare: 18 noiembrie 2026','version':'Versiunea 2.5','languageName':'Română','path':'ro'},
  'da': {'htmlLang':'da','title':'Privatlivspolitik','policyTitle':'Riovs privatlivspolitik','lastUpdated':'Senest opdateret: 18. november 2026','version':'Version 2.5','languageName':'Dansk','path':'da'},
  'de': {'htmlLang':'de','title':'Datenschutzerklärung','policyTitle':'Datenschutzerklärung von Riov','lastUpdated':'Zuletzt aktualisiert: 18. November 2026','version':'Version 2.5','languageName':'Deutsch','path':'de'},
  'nl': {'htmlLang':'nl-NL','title':'Privacyverklaring','policyTitle':'Privacyverklaring van Riov','lastUpdated':'Laatst bijgewerkt: 18 november 2026','version':'Versie 2.5','languageName':'Nederlands','path':'nl'},
  'pl': {'htmlLang':'pl-PL','title':'Polityka prywatności','policyTitle':'Polityka prywatności Riov','lastUpdated':'Ostatnia aktualizacja: 18 listopada 2026 r.','version':'Wersja 2.5','languageName':'Polski','path':'pl'},
  'sv': {'htmlLang':'sv-SE','title':'Integritetspolicy','policyTitle':'Riovs integritetspolicy','lastUpdated':'Senast uppdaterad: 18 november 2026','version':'Version 2.5','languageName':'Svenska','path':'sv'},
  'cs': {'htmlLang':'cs-CZ','title':'Zásady ochrany osobních údajů','policyTitle':'Zásady ochrany osobních údajů Riov','lastUpdated':'Poslední aktualizace: 18. listopadu 2026','version':'Verze 2.5','languageName':'Čeština','path':'cs'},
  'el': {'htmlLang':'el-GR','title':'Πολιτική απορρήτου','policyTitle':'Πολιτική απορρήτου του Riov','lastUpdated':'Τελευταία ενημέρωση: 18 Νοεμβρίου 2026','version':'Έκδοση 2.5','languageName':'Ελληνικά','path':'el'},
  'hu': {'htmlLang':'hu-HU','title':'Adatvédelmi tájékoztató','policyTitle':'A Riov adatvédelmi tájékoztatója','lastUpdated':'Utolsó frissítés: 2026. november 18.','version':'Verzió: 2.5','languageName':'Magyar','path':'hu'},
  'bg': {'htmlLang':'bg-BG','title':'Политика за поверителност','policyTitle':'Политика за поверителност на Riov','lastUpdated':'Последна актуализация: 18 ноември 2026 г.','version':'Версия 2.5','languageName':'Български','path':'bg'},
  'sk': {'htmlLang':'sk-SK','title':'Zásady ochrany osobných údajov','policyTitle':'Zásady ochrany osobných údajov Riov','lastUpdated':'Posledná aktualizácia: 18. novembra 2026','version':'Verzia 2.5','languageName':'Slovenčina','path':'sk'},
  'fi': {'htmlLang':'fi-FI','title':'Tietosuojaseloste','policyTitle':'Riovin tietosuojaseloste','lastUpdated':'Päivitetty viimeksi 18. marraskuuta 2026','version':'Versio 2.5','languageName':'Suomi','path':'fi'},
  'hr': {'htmlLang':'hr-HR','title':'Politika privatnosti','policyTitle':'Politika privatnosti Riova','lastUpdated':'Posljednje ažuriranje: 18. studenoga 2026.','version':'Verzija 2.5','languageName':'Hrvatski','path':'hr'},
  'sl': {'htmlLang':'sl-SI','title':'Politika zasebnosti','policyTitle':'Politika zasebnosti Riov','lastUpdated':'Zadnja posodobitev: 18. novembra 2026','version':'Različica 2.5','languageName':'Slovenščina','path':'sl'},
  'et': {'htmlLang':'et-EE','title':'Privaatsuspoliitika','policyTitle':'Riovi privaatsuspoliitika','lastUpdated':'Viimati uuendatud: 18. november 2026','version':'Versioon 2.5','languageName':'Eesti','path':'et'},
  'lv': {'htmlLang':'lv-LV','title':'Privātuma politika','policyTitle':'Riov privātuma politika','lastUpdated':'Pēdējo reizi atjaunināts: 2026. gada 18. novembrī','version':'Versija 2.5','languageName':'Latviešu','path':'lv'},
  'lt': {'htmlLang':'lt-LT','title':'Privatumo politika','policyTitle':'Riov privatumo politika','lastUpdated':'Paskutinį kartą atnaujinta: 2026 m. lapkričio 18 d.','version':'Versija 2.5','languageName':'Lietuvių','path':'lt'},
  'mt': {'htmlLang':'mt-MT','title':'Politika tal-Privatezza','policyTitle':"Politika tal-Privatezza ta' Riov",'lastUpdated':"L-aħħar aġġornament: 18 ta' Novembru 2026",'version':'Verżjoni 2.5','languageName':'Malti','path':'mt'},
  'nb': {'htmlLang':'nb-NO','title':'Personvernerklæring','policyTitle':'Riovs personvernerklæring','lastUpdated':'Sist oppdatert: 18. november 2026','version':'Versjon 2.5','languageName':'Norsk bokmål','path':'nb'},
  'is': {'htmlLang':'is-IS','title':'Persónuverndarstefna','policyTitle':'Persónuverndarstefna Riov','lastUpdated':'Síðast uppfært: 18. nóvember 2026','version':'Útgáfa 2.5','languageName':'Íslenska','path':'is'},
  'tr': {'htmlLang':'tr-TR','title':'Gizlilik Politikası','policyTitle':'Riov Gizlilik Politikası','lastUpdated':'Son güncelleme: 18 Kasım 2026','version':'Sürüm 2.5','languageName':'Türkçe','path':'tr'},
  'sq': {'htmlLang':'sq-AL','title':'Politika e Privatësisë','policyTitle':'Politika e Privatësisë e Riov','lastUpdated':'Përditësuar së fundi: 18 nëntor 2026','version':'Versioni 2.5','languageName':'Shqip','path':'sq'},
  'sr': {'htmlLang':'sr-Cyrl-RS','title':'Политика приватности','policyTitle':'Политика приватности Riov-а','lastUpdated':'Последње ажурирање: 18. новембра 2026.','version':'Верзија 2.5','languageName':'Српски','path':'sr'},
  'bs': {'htmlLang':'bs-BA','title':'Politika privatnosti','policyTitle':'Politika privatnosti Riova','lastUpdated':'Posljednje ažuriranje: 18. novembra 2026.','version':'Verzija 2.5','languageName':'Bosanski','path':'bs'},
  'mk': {'htmlLang':'mk-MK','title':'Политика за приватност','policyTitle':'Политика за приватност на Riov','lastUpdated':'Последно ажурирање: 18 ноември 2026','version':'Верзија 2.5','languageName':'Македонски','path':'mk'},
}
SWITCHER = {
  'en':'Language','es':'Idioma','ca':'Idioma','fr':'Langue','it':'Lingua','ro':'Limbă','da':'Sprog','de':'Sprache',
  'nl':'Taal','pl':'Język','sv':'Språk','cs':'Jazyk','el':'Γλώσσα',
  'hu':'Nyelv','bg':'Език','sk':'Jazyk','fi':'Kieli',
  'hr':'Jezik','sl':'Jezik','et':'Keel','lv':'Valoda',
  'lt':'Kalba','mt':'Lingwa',
  'nb':'Språk','is':'Tungumál','tr':'Dil','sq':'Gjuha',
  'sr':'Језик','bs':'Jezik','mk':'Јазик',
}

def md_to_html(md: str, meta: dict) -> str:
    lines = md.split('\n')
    # drop H1 (renderer supplies title) and the meta line; check both match META
    assert lines[0] == f"# {meta['policyTitle']}", lines[0]
    assert lines[2] == f"**{meta['lastUpdated']}** · {meta['version']}", lines[2]
    body = '\n'.join(lines[3:])
    body = re.sub(r'(?m)^  (?=\S)', '    ', body)
    body = re.sub(r'(?m)^(    [^ -].*)\n(- )', r'\1\n\n\2', body)
    html = markdown.markdown(body, extensions=['tables','sane_lists'])
    html = re.sub(r'<a href="http', r'<a target="_blank" rel="noopener noreferrer" href="http', html)
    return html

index = []
for lang, meta in META.items():
    md = (SRC / f'{lang}.md').read_text()
    content = md_to_html(md, meta)
    meta_html = f"<p><strong>{meta['lastUpdated']}</strong> · {meta['version']}</p>"
    obj = {
        'lang': lang,
        'htmlLang': meta['htmlLang'],
        'title': meta['title'],
        'policyTitle': meta['policyTitle'],
        'metaHtml': meta_html,
        'contentHtml': content,
        'switcherLabel': SWITCHER[lang],
        'languageName': meta['languageName'],
        'path': meta['path'],
    }
    out = ROOT / 'content' / 'privacy' / f'{lang}.ts'
    out.write_text(
        f"import type {{ PrivacyLocale }} from '@/lib/privacy';\n\n"
        f"const locale: PrivacyLocale = {json.dumps(obj, ensure_ascii=False, indent=2)};\n\n"
        f"export default locale;\n"
    )
    index.append(lang)
    print('wrote', lang, len(content))

(ROOT / 'content' / 'privacy' / 'index.ts').write_text(
'''import type { PrivacyLocale } from '@/lib/privacy';
import en from './en';
import es from './es';
import ca from './ca';
import fr from './fr';
import it from './it';
import ro from './ro';
import da from './da';
import de from './de';
import nl from './nl';
import pl from './pl';
import sv from './sv';
import cs from './cs';
import el from './el';
import hu from './hu';
import bg from './bg';
import sk from './sk';
import fi from './fi';
import hr from './hr';
import sl from './sl';
import et from './et';
import lv from './lv';
import lt from './lt';
import mt from './mt';
import nb from './nb';
import isIS from './is';
import tr from './tr';
import sq from './sq';
import sr from './sr';
import bs from './bs';
import mk from './mk';

export const PRIVACY_LOCALES: Record<string, PrivacyLocale> = { en, es, ca, fr, it, ro, da, de, nl, pl, sv, cs, el, hu, bg, sk, fi, hr, sl, et, lv, lt, mt, nb, is: isIS, tr, sq, sr, bs, mk };
export const TRANSLATED_LANGS = ['ca', 'es', 'fr', 'it', 'ro', 'da', 'de', 'nl', 'pl', 'sv', 'cs', 'el', 'hu', 'bg', 'sk', 'fi', 'hr', 'sl', 'et', 'lv', 'lt', 'mt', 'nb', 'is', 'tr', 'sq', 'sr', 'bs', 'mk'] as const;
export type TranslatedLang = (typeof TRANSLATED_LANGS)[number];
export function getPrivacyLocale(lang: string): PrivacyLocale | undefined {
  return PRIVACY_LOCALES[lang];
}
'''
)
print('done')
