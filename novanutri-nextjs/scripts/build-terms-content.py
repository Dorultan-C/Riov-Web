#!/usr/bin/env python3
# Regenerates content/terms/*.ts from content/terms/src/*.md (pip install markdown).
# Modeled on scripts/build-privacy-content.py.
import markdown, re, json, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'content' / 'terms' / 'src'
META = {
  'en': {'htmlLang':'en','title':'Terms and Conditions','termsTitle':'Riov Terms and Conditions','lastUpdated':'Last updated: {{LAST_UPDATED}}','effectiveLabel':'Effective','version':'Version 2.4','languageName':'English','path':''},
  'es': {'htmlLang':'es','title':'Términos y Condiciones','termsTitle':'Términos y Condiciones de Riov','lastUpdated':'Última actualización: {{LAST_UPDATED}}','effectiveLabel':'Vigente desde','version':'Versión 2.4','languageName':'Español','path':'es'},
  'ca': {'htmlLang':'ca','title':'Termes i condicions','termsTitle':'Termes i condicions de Riov','lastUpdated':"Darrera actualització: {{LAST_UPDATED}}",'effectiveLabel':'En vigor','version':'Versió 2.4','languageName':'Català','path':'ca'},
  'fr': {'htmlLang':'fr','title':"Conditions générales d'utilisation",'termsTitle':"Conditions générales d'utilisation de Riov",'lastUpdated':'Dernière mise à jour : {{LAST_UPDATED}}','effectiveLabel':'En vigueur','version':'Version 2.4','languageName':'Français','path':'fr'},
  'it': {'htmlLang':'it','title':'Termini e condizioni','termsTitle':'Termini e condizioni di Riov','lastUpdated':'Ultimo aggiornamento: {{LAST_UPDATED}}','effectiveLabel':'In vigore','version':'Versione 2.4','languageName':'Italiano','path':'it'},
  'ro': {'htmlLang':'ro','title':'Termeni și condiții','termsTitle':'Termenii și condițiile Riov','lastUpdated':'Ultima actualizare: {{LAST_UPDATED}}','effectiveLabel':'În vigoare','version':'Versiunea 2.4','languageName':'Română','path':'ro'},
  'da': {'htmlLang':'da','title':'Vilkår og betingelser','termsTitle':'Riovs vilkår og betingelser','lastUpdated':'Senest opdateret: {{LAST_UPDATED}}','effectiveLabel':'Gældende fra','version':'Version 2.4','languageName':'Dansk','path':'da'},
  'de': {'htmlLang':'de','title':'Allgemeine Geschäftsbedingungen','termsTitle':'Allgemeine Geschäftsbedingungen von Riov','lastUpdated':'Zuletzt aktualisiert: {{LAST_UPDATED}}','effectiveLabel':'Gültig ab','version':'Version 2.4','languageName':'Deutsch','path':'de'},
  'pt': {'htmlLang':'pt-PT','title':'Termos e Condições','termsTitle':'Termos e Condições da Riov','lastUpdated':'Última atualização: {{LAST_UPDATED}}','effectiveLabel':'Em vigor','version':'Versão 2.4','languageName':'Português','path':'pt'},
  'nl': {'htmlLang':'nl-NL','title':'Algemene voorwaarden','termsTitle':'Algemene voorwaarden van Riov','lastUpdated':'Laatst bijgewerkt: {{LAST_UPDATED}}','effectiveLabel':'Van kracht','version':'Versie 2.4','languageName':'Nederlands','path':'nl'},
  'pl': {'htmlLang':'pl-PL','title':'Regulamin','termsTitle':'Regulamin Riov','lastUpdated':'Ostatnia aktualizacja: {{LAST_UPDATED}}','effectiveLabel':'Obowiązuje od','version':'Wersja 2.4','languageName':'Polski','path':'pl'},
  'sv': {'htmlLang':'sv-SE','title':'Användarvillkor','termsTitle':'Riovs användarvillkor','lastUpdated':'Senast uppdaterad: {{LAST_UPDATED}}','effectiveLabel':'Gäller från','version':'Version 2.4','languageName':'Svenska','path':'sv'},
  'cs': {'htmlLang':'cs-CZ','title':'Obchodní podmínky','termsTitle':'Obchodní podmínky Riov','lastUpdated':'Poslední aktualizace: {{LAST_UPDATED}}','effectiveLabel':'Účinné od','version':'Verze 2.4','languageName':'Čeština','path':'cs'},
  'el': {'htmlLang':'el-GR','title':'Όροι και προϋποθέσεις','termsTitle':'Όροι και προϋποθέσεις του Riov','lastUpdated':'Τελευταία ενημέρωση: {{LAST_UPDATED}}','effectiveLabel':'Ισχύει από','version':'Έκδοση 2.4','languageName':'Ελληνικά','path':'el'},
  'hu': {'htmlLang':'hu-HU','title':'Általános Szerződési Feltételek','termsTitle':'A Riov általános szerződési feltételei','lastUpdated':'Utolsó frissítés: {{LAST_UPDATED}}','effectiveLabel':'Hatályos','version':'Verzió: 2.4','languageName':'Magyar','path':'hu'},
  'bg': {'htmlLang':'bg-BG','title':'Общи условия','termsTitle':'Общи условия на Riov','lastUpdated':'Последна актуализация: {{LAST_UPDATED}}','effectiveLabel':'В сила от','version':'Версия 2.4','languageName':'Български','path':'bg'},
  'sk': {'htmlLang':'sk-SK','title':'Obchodné podmienky','termsTitle':'Obchodné podmienky Riov','lastUpdated':'Posledná aktualizácia: {{LAST_UPDATED}}','effectiveLabel':'Účinné od','version':'Verzia 2.4','languageName':'Slovenčina','path':'sk'},
  'fi': {'htmlLang':'fi-FI','title':'Käyttöehdot','termsTitle':'Riovin käyttöehdot','lastUpdated':'Päivitetty viimeksi {{LAST_UPDATED}}','effectiveLabel':'Voimassa','version':'Versio 2.4','languageName':'Suomi','path':'fi'},
  'hr': {'htmlLang':'hr-HR','title':'Uvjeti korištenja','termsTitle':'Uvjeti korištenja Riova','lastUpdated':'Posljednje ažuriranje: {{LAST_UPDATED}}','effectiveLabel':'Na snazi od','version':'Verzija 2.4','languageName':'Hrvatski','path':'hr'},
  'sl': {'htmlLang':'sl-SI','title':'Pogoji uporabe','termsTitle':'Pogoji uporabe Riov','lastUpdated':'Zadnja posodobitev: {{LAST_UPDATED}}','effectiveLabel':'Velja od','version':'Različica 2.4','languageName':'Slovenščina','path':'sl'},
  'et': {'htmlLang':'et-EE','title':'Kasutustingimused','termsTitle':'Riovi kasutustingimused','lastUpdated':'Viimati uuendatud: {{LAST_UPDATED}}','effectiveLabel':'Jõustub','version':'Versioon 2.4','languageName':'Eesti','path':'et'},
  'lv': {'htmlLang':'lv-LV','title':'Lietošanas noteikumi','termsTitle':'Riov lietošanas noteikumi','lastUpdated':'Pēdējo reizi atjaunināts: {{LAST_UPDATED}}','effectiveLabel':'Spēkā no','version':'Versija 2.4','languageName':'Latviešu','path':'lv'},
  'lt': {'htmlLang':'lt-LT','title':'Naudojimo sąlygos','termsTitle':'Riov naudojimo sąlygos','lastUpdated':'Paskutinį kartą atnaujinta: {{LAST_UPDATED}}','effectiveLabel':'Įsigalioja','version':'Versija 2.4','languageName':'Lietuvių','path':'lt'},
  'mt': {'htmlLang':'mt-MT','title':'Termini u Kondizzjonijiet','termsTitle':"Termini u Kondizzjonijiet ta' Riov",'lastUpdated':"L-aħħar aġġornament: {{LAST_UPDATED}}",'effectiveLabel':'Fis-seħħ','version':'Verżjoni 2.4','languageName':'Malti','path':'mt'},
  'es-us': {'htmlLang':'es-US','title':'Términos y Condiciones','termsTitle':'Términos y Condiciones de Riov','lastUpdated':'Última actualización: {{LAST_UPDATED}}','effectiveLabel':'Vigente desde','version':'Versión 2.4','languageName':'Español (EE. UU.)','path':'es-us'},
  'nb': {'htmlLang':'nb-NO','title':'Vilkår og betingelser','termsTitle':'Riovs vilkår og betingelser','lastUpdated':'Sist oppdatert: {{LAST_UPDATED}}','effectiveLabel':'Gjelder fra','version':'Versjon 2.4','languageName':'Norsk bokmål','path':'nb'},
  'is': {'htmlLang':'is-IS','title':'Skilmálar og skilyrði','termsTitle':'Skilmálar og skilyrði Riov','lastUpdated':'Síðast uppfært: {{LAST_UPDATED}}','effectiveLabel':'Gildir frá','version':'Útgáfa 2.4','languageName':'Íslenska','path':'is'},
  'tr': {'htmlLang':'tr-TR','title':'Şartlar ve Koşullar','termsTitle':'Riov Şartlar ve Koşulları','lastUpdated':'Son güncelleme: {{LAST_UPDATED}}','effectiveLabel':'Yürürlük','version':'Sürüm 2.4','languageName':'Türkçe','path':'tr'},
  'sq': {'htmlLang':'sq-AL','title':'Kushtet dhe Termat','termsTitle':'Kushtet dhe Termat e Riov','lastUpdated':'Përditësuar së fundi: {{LAST_UPDATED}}','effectiveLabel':'Në fuqi','version':'Versioni 2.4','languageName':'Shqip','path':'sq'},
  'sr': {'htmlLang':'sr-Cyrl-RS','title':'Услови коришћења','termsTitle':'Услови коришћења Riov-а','lastUpdated':'Последње ажурирање: {{LAST_UPDATED}}','effectiveLabel':'На снази од','version':'Верзија 2.4','languageName':'Српски','path':'sr'},
  'bs': {'htmlLang':'bs-BA','title':'Uslovi korištenja','termsTitle':'Uslovi korištenja Riova','lastUpdated':'Posljednje ažuriranje: {{LAST_UPDATED}}','effectiveLabel':'Na snazi od','version':'Verzija 2.4','languageName':'Bosanski','path':'bs'},
  'mk': {'htmlLang':'mk-MK','title':'Услови за користење','termsTitle':'Услови за користење на Riov','lastUpdated':'Последно ажурирање: {{LAST_UPDATED}}','effectiveLabel':'Во сила од','version':'Верзија 2.4','languageName':'Македонски','path':'mk'},
  'uk': {'htmlLang':'uk-UA','title':'Умови користування','termsTitle':'Умови користування Riov','lastUpdated':'Останнє оновлення: {{LAST_UPDATED}}','effectiveLabel':'Чинна з','version':'Версія 2.4','languageName':'Українська','path':'uk'},
  'hi': {'htmlLang':'hi-IN','title':'नियम और शर्तें','termsTitle':'Riov नियम और शर्तें','lastUpdated':'अंतिम अपडेट: {{LAST_UPDATED}}','effectiveLabel':'प्रभावी','version':'संस्करण 2.4','languageName':'हिन्दी','path':'hi'},
  'ru': {'htmlLang':'ru','title':'Условия использования','termsTitle':'Условия использования Riov','lastUpdated':'Последнее обновление: {{LAST_UPDATED}}','effectiveLabel':'Вступает в силу','version':'Версия 2.4','languageName':'Русский','path':'ru'},
  'zh': {'htmlLang':'zh-Hans','title':'条款和条件','termsTitle':'Riov 条款和条件','lastUpdated':'最近更新：{{LAST_UPDATED}}','effectiveLabel':'生效日期','version':'版本 2.4','languageName':'简体中文','path':'zh'},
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
    assert lines[0] == f"# {meta['termsTitle']}", lines[0]
    assert lines[2] == f"**{meta['lastUpdated']}** · **{meta['effectiveLabel']}: {{{{EFFECTIVE}}}}** · {meta['version']}", lines[2]
    body = '\n'.join(lines[3:])
    # nested list items are indented 2 or 3 spaces in the source; Python-Markdown needs 4
    body = re.sub(r'(?m)^ {2,3}(?=\S)', '    ', body)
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
        'termsTitle': meta['termsTitle'],
        'metaHtml': meta_html,
        'contentHtml': content,
        'switcherLabel': SWITCHER[lang],
        'languageName': meta['languageName'],
        'path': meta['path'],
    }
    out = ROOT / 'content' / 'terms' / f'{lang}.ts'
    out.write_text(
        f"import type {{ TermsLocale }} from '@/lib/terms';\n\n"
        f"const locale: TermsLocale = {json.dumps(obj, ensure_ascii=False, indent=2)};\n\n"
        f"export default locale;\n"
    )
    index.append(lang)
    print('wrote', lang, len(content))

(ROOT / 'content' / 'terms' / 'index.ts').write_text(
'''import type { TermsLocale } from '@/lib/terms';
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

export const TERMS_LOCALES: Record<string, TermsLocale> = { en, es, ca, fr, it, ro, da, de, pt, nl, pl, sv, cs, el, hu, bg, sk, fi, hr, sl, et, lv, lt, mt, 'es-us': esUs, nb, is: isIS, tr, sq, sr, bs, mk, uk, hi, ru, zh };
export const TRANSLATED_LANGS = ['ca', 'es', 'fr', 'it', 'ro', 'da', 'de', 'pt', 'nl', 'pl', 'sv', 'cs', 'el', 'hu', 'bg', 'sk', 'fi', 'hr', 'sl', 'et', 'lv', 'lt', 'mt', 'es-us', 'nb', 'is', 'tr', 'sq', 'sr', 'bs', 'mk', 'uk', 'hi', 'ru', 'zh'] as const;
export type TranslatedLang = (typeof TRANSLATED_LANGS)[number];
export function getTermsLocale(lang: string): TermsLocale | undefined {
  return TERMS_LOCALES[lang];
}
'''
)
print('done')
