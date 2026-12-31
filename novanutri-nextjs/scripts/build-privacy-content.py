#!/usr/bin/env python3
# Regenerates content/privacy/*.ts from content/privacy/src/*.md (pip install markdown).
import markdown, re, json, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'content' / 'privacy' / 'src'
META = {
  'en': {'htmlLang':'en','title':'Privacy Policy','policyTitle':'Riov Privacy Policy','lastUpdated':'Last updated: {{LAST_UPDATED}}','effectiveLabel':'Effective','version':'Version 2.8','languageName':'English','path':''},
  'es': {'htmlLang':'es','title':'Política de privacidad','policyTitle':'Política de privacidad de Riov','lastUpdated':'Última actualización: {{LAST_UPDATED}}','effectiveLabel':'Vigente desde','version':'Versión 2.8','languageName':'Español','path':'es'},
  'ca': {'htmlLang':'ca','title':'Política de privadesa','policyTitle':'Política de privadesa de Riov','lastUpdated':'Darrera actualització: {{LAST_UPDATED}}','effectiveLabel':'En vigor','version':'Versió 2.8','languageName':'Català','path':'ca'},
  'fr': {'htmlLang':'fr','title':'Politique de confidentialité','policyTitle':'Politique de confidentialité de Riov','lastUpdated':'Dernière mise à jour : {{LAST_UPDATED}}','effectiveLabel':'En vigueur','version':'Version 2.8','languageName':'Français','path':'fr'},
  'it': {'htmlLang':'it','title':'Informativa sulla privacy','policyTitle':'Informativa sulla privacy di Riov','lastUpdated':'Ultimo aggiornamento: {{LAST_UPDATED}}','effectiveLabel':'In vigore','version':'Versione 2.8','languageName':'Italiano','path':'it'},
  'ro': {'htmlLang':'ro','title':'Politică de confidențialitate','policyTitle':'Politica de confidențialitate Riov','lastUpdated':'Ultima actualizare: {{LAST_UPDATED}}','effectiveLabel':'În vigoare','version':'Versiunea 2.8','languageName':'Română','path':'ro'},
  'da': {'htmlLang':'da','title':'Privatlivspolitik','policyTitle':'Riovs privatlivspolitik','lastUpdated':'Senest opdateret: {{LAST_UPDATED}}','effectiveLabel':'Gældende fra','version':'Version 2.8','languageName':'Dansk','path':'da'},
  'de': {'htmlLang':'de','title':'Datenschutzerklärung','policyTitle':'Datenschutzerklärung von Riov','lastUpdated':'Zuletzt aktualisiert: {{LAST_UPDATED}}','effectiveLabel':'Gültig ab','version':'Version 2.8','languageName':'Deutsch','path':'de'},
  'pt': {'htmlLang':'pt-PT','title':'Política de privacidade','policyTitle':'Política de privacidade da Riov','lastUpdated':'Última atualização: {{LAST_UPDATED}}','effectiveLabel':'Em vigor','version':'Versão 2.8','languageName':'Português','path':'pt'},
  'nl': {'htmlLang':'nl-NL','title':'Privacyverklaring','policyTitle':'Privacyverklaring van Riov','lastUpdated':'Laatst bijgewerkt: {{LAST_UPDATED}}','effectiveLabel':'Van kracht','version':'Versie 2.8','languageName':'Nederlands','path':'nl'},
  'pl': {'htmlLang':'pl-PL','title':'Polityka prywatności','policyTitle':'Polityka prywatności Riov','lastUpdated':'Ostatnia aktualizacja: {{LAST_UPDATED}}','effectiveLabel':'Obowiązuje od','version':'Wersja 2.8','languageName':'Polski','path':'pl'},
  'sv': {'htmlLang':'sv-SE','title':'Integritetspolicy','policyTitle':'Riovs integritetspolicy','lastUpdated':'Senast uppdaterad: {{LAST_UPDATED}}','effectiveLabel':'Gäller från','version':'Version 2.8','languageName':'Svenska','path':'sv'},
  'cs': {'htmlLang':'cs-CZ','title':'Zásady ochrany osobních údajů','policyTitle':'Zásady ochrany osobních údajů Riov','lastUpdated':'Poslední aktualizace: {{LAST_UPDATED}}','effectiveLabel':'Účinné od','version':'Verze 2.8','languageName':'Čeština','path':'cs'},
  'el': {'htmlLang':'el-GR','title':'Πολιτική απορρήτου','policyTitle':'Πολιτική απορρήτου του Riov','lastUpdated':'Τελευταία ενημέρωση: {{LAST_UPDATED}}','effectiveLabel':'Ισχύει από','version':'Έκδοση 2.8','languageName':'Ελληνικά','path':'el'},
  'hu': {'htmlLang':'hu-HU','title':'Adatvédelmi tájékoztató','policyTitle':'A Riov adatvédelmi tájékoztatója','lastUpdated':'Utolsó frissítés: {{LAST_UPDATED}}','effectiveLabel':'Hatályos','version':'Verzió: 2.8','languageName':'Magyar','path':'hu'},
  'bg': {'htmlLang':'bg-BG','title':'Политика за поверителност','policyTitle':'Политика за поверителност на Riov','lastUpdated':'Последна актуализация: {{LAST_UPDATED}}','effectiveLabel':'В сила от','version':'Версия 2.8','languageName':'Български','path':'bg'},
  'sk': {'htmlLang':'sk-SK','title':'Zásady ochrany osobných údajov','policyTitle':'Zásady ochrany osobných údajov Riov','lastUpdated':'Posledná aktualizácia: {{LAST_UPDATED}}','effectiveLabel':'Účinné od','version':'Verzia 2.8','languageName':'Slovenčina','path':'sk'},
  'fi': {'htmlLang':'fi-FI','title':'Tietosuojaseloste','policyTitle':'Riovin tietosuojaseloste','lastUpdated':'Päivitetty viimeksi {{LAST_UPDATED}}','effectiveLabel':'Voimassa','version':'Versio 2.8','languageName':'Suomi','path':'fi'},
  'hr': {'htmlLang':'hr-HR','title':'Politika privatnosti','policyTitle':'Politika privatnosti Riova','lastUpdated':'Posljednje ažuriranje: {{LAST_UPDATED}}','effectiveLabel':'Na snazi od','version':'Verzija 2.8','languageName':'Hrvatski','path':'hr'},
  'sl': {'htmlLang':'sl-SI','title':'Politika zasebnosti','policyTitle':'Politika zasebnosti Riov','lastUpdated':'Zadnja posodobitev: {{LAST_UPDATED}}','effectiveLabel':'Velja od','version':'Različica 2.8','languageName':'Slovenščina','path':'sl'},
  'et': {'htmlLang':'et-EE','title':'Privaatsuspoliitika','policyTitle':'Riovi privaatsuspoliitika','lastUpdated':'Viimati uuendatud: {{LAST_UPDATED}}','effectiveLabel':'Jõustub','version':'Versioon 2.8','languageName':'Eesti','path':'et'},
  'lv': {'htmlLang':'lv-LV','title':'Privātuma politika','policyTitle':'Riov privātuma politika','lastUpdated':'Pēdējo reizi atjaunināts: {{LAST_UPDATED}}','effectiveLabel':'Spēkā no','version':'Versija 2.8','languageName':'Latviešu','path':'lv'},
  'lt': {'htmlLang':'lt-LT','title':'Privatumo politika','policyTitle':'Riov privatumo politika','lastUpdated':'Paskutinį kartą atnaujinta: {{LAST_UPDATED}}','effectiveLabel':'Įsigalioja','version':'Versija 2.8','languageName':'Lietuvių','path':'lt'},
  'mt': {'htmlLang':'mt-MT','title':'Politika tal-Privatezza','policyTitle':"Politika tal-Privatezza ta' Riov",'lastUpdated':"L-aħħar aġġornament: {{LAST_UPDATED}}",'effectiveLabel':'Fis-seħħ','version':'Verżjoni 2.8','languageName':'Malti','path':'mt'},
  'es-us': {'htmlLang':'es-US','title':'Política de privacidad','policyTitle':'Política de privacidad de Riov','lastUpdated':'Última actualización: {{LAST_UPDATED}}','effectiveLabel':'Vigente desde','version':'Versión 2.8','languageName':'Español (EE. UU.)','path':'es-us'},
  'nb': {'htmlLang':'nb-NO','title':'Personvernerklæring','policyTitle':'Riovs personvernerklæring','lastUpdated':'Sist oppdatert: {{LAST_UPDATED}}','effectiveLabel':'Gjelder fra','version':'Versjon 2.8','languageName':'Norsk bokmål','path':'nb'},
  'is': {'htmlLang':'is-IS','title':'Persónuverndarstefna','policyTitle':'Persónuverndarstefna Riov','lastUpdated':'Síðast uppfært: {{LAST_UPDATED}}','effectiveLabel':'Gildir frá','version':'Útgáfa 2.8','languageName':'Íslenska','path':'is'},
  'tr': {'htmlLang':'tr-TR','title':'Gizlilik Politikası','policyTitle':'Riov Gizlilik Politikası','lastUpdated':'Son güncelleme: {{LAST_UPDATED}}','effectiveLabel':'Yürürlük','version':'Sürüm 2.8','languageName':'Türkçe','path':'tr'},
  'sq': {'htmlLang':'sq-AL','title':'Politika e Privatësisë','policyTitle':'Politika e Privatësisë e Riov','lastUpdated':'Përditësuar së fundi: {{LAST_UPDATED}}','effectiveLabel':'Në fuqi','version':'Versioni 2.8','languageName':'Shqip','path':'sq'},
  'sr': {'htmlLang':'sr-Cyrl-RS','title':'Политика приватности','policyTitle':'Политика приватности Riov-а','lastUpdated':'Последње ажурирање: {{LAST_UPDATED}}','effectiveLabel':'На снази од','version':'Верзија 2.8','languageName':'Српски','path':'sr'},
  'bs': {'htmlLang':'bs-BA','title':'Politika privatnosti','policyTitle':'Politika privatnosti Riova','lastUpdated':'Posljednje ažuriranje: {{LAST_UPDATED}}','effectiveLabel':'Na snazi od','version':'Verzija 2.8','languageName':'Bosanski','path':'bs'},
  'mk': {'htmlLang':'mk-MK','title':'Политика за приватност','policyTitle':'Политика за приватност на Riov','lastUpdated':'Последно ажурирање: {{LAST_UPDATED}}','effectiveLabel':'Во сила од','version':'Верзија 2.8','languageName':'Македонски','path':'mk'},
  'uk': {'htmlLang':'uk-UA','title':'Політика конфіденційності','policyTitle':'Політика конфіденційності Riov','lastUpdated':'Останнє оновлення: {{LAST_UPDATED}}','effectiveLabel':'Чинна з','version':'Версія 2.8','languageName':'Українська','path':'uk'},
  'hi': {'htmlLang':'hi-IN','title':'गोपनीयता नीति','policyTitle':'Riov गोपनीयता नीति','lastUpdated':'अंतिम अपडेट: {{LAST_UPDATED}}','effectiveLabel':'प्रभावी','version':'संस्करण 2.8','languageName':'हिन्दी','path':'hi'},
  'ru': {'htmlLang':'ru','title':'Политика конфиденциальности','policyTitle':'Политика конфиденциальности Riov','lastUpdated':'Последнее обновление: {{LAST_UPDATED}}','effectiveLabel':'Вступает в силу','version':'Версия 2.8','languageName':'Русский','path':'ru'},
  'zh': {'htmlLang':'zh-Hans','title':'隐私政策','policyTitle':'Riov 隐私政策','lastUpdated':'最近更新：{{LAST_UPDATED}}','effectiveLabel':'生效日期','version':'版本 2.8','languageName':'简体中文','path':'zh'},
}
SWITCHER = {
  'en':'Language','es':'Idioma','ca':'Idioma','fr':'Langue','it':'Lingua','ro':'Limbă','da':'Sprog','de':'Sprache',
  'pt':'Idioma','nl':'Taal','pl':'Język','sv':'Språk','cs':'Jazyk','el':'Γλώσσα',
  'hu':'Nyelv','bg':'Език','sk':'Jazyk','fi':'Kieli',
  'hr':'Jezik','sl':'Jezik','et':'Keel','lv':'Valoda',
  'lt':'Kalba','mt':'Lingwa','es-us':'Idioma',
  'nb':'Språk','is':'Tungumál','tr':'Dil','sq':'Gjuha',
  'sr':'Језик','bs':'Jezik','mk':'Јазик','uk':'Мова','hi':'भाषा',
  'ru':'Язык','zh':'语言',
}

def md_to_html(md: str, meta: dict) -> str:
    lines = md.split('\n')
    # drop H1 (renderer supplies title) and the meta line; check both match META
    assert lines[0] == f"# {meta['policyTitle']}", lines[0]
    assert lines[2] == f"**{meta['lastUpdated']}** · **{meta['effectiveLabel']}: {{{{EFFECTIVE}}}}** · {meta['version']}", lines[2]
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
    meta_html = f"<p><strong>{meta['lastUpdated']}</strong> · <strong>{meta['effectiveLabel']}: {{{{EFFECTIVE}}}}</strong> · {meta['version']}</p>"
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
import pt from './pt';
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
import esUs from './es-us';
import nb from './nb';
import isIS from './is';
import tr from './tr';
import sq from './sq';
import sr from './sr';
import bs from './bs';
import mk from './mk';
import uk from './uk';
import hi from './hi';
import ru from './ru';
import zh from './zh';

export const PRIVACY_LOCALES: Record<string, PrivacyLocale> = { en, es, ca, fr, it, ro, da, de, pt, nl, pl, sv, cs, el, hu, bg, sk, fi, hr, sl, et, lv, lt, mt, 'es-us': esUs, nb, is: isIS, tr, sq, sr, bs, mk, uk, hi, ru, zh };
export const TRANSLATED_LANGS = ['ca', 'es', 'fr', 'it', 'ro', 'da', 'de', 'pt', 'nl', 'pl', 'sv', 'cs', 'el', 'hu', 'bg', 'sk', 'fi', 'hr', 'sl', 'et', 'lv', 'lt', 'mt', 'es-us', 'nb', 'is', 'tr', 'sq', 'sr', 'bs', 'mk', 'uk', 'hi', 'ru', 'zh'] as const;
export type TranslatedLang = (typeof TRANSLATED_LANGS)[number];
export function getPrivacyLocale(lang: string): PrivacyLocale | undefined {
  return PRIVACY_LOCALES[lang];
}
'''
)
print('done')
