#!/usr/bin/env python3
# Regenerates content/consumer-health/*.ts from content/consumer-health/src/*.md (pip install markdown).
# Modeled on scripts/build-privacy-content.py. Line 3 is the meta paragraph (no version string).
import markdown, re, json, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'content' / 'consumer-health' / 'src'
META = {
  'en': {'htmlLang':'en','title':'Consumer Health Data Privacy Policy','policyTitle':'Riov Consumer Health Data Privacy Policy','languageName':'English','path':''},
  'es': {'htmlLang':'es','title':'Política de privacidad de datos de salud del consumidor','policyTitle':'Política de privacidad de datos de salud del consumidor de Riov','languageName':'Español','path':'es'},
  'es-us': {'htmlLang':'es-US','title':'Política de privacidad de datos de salud del consumidor','policyTitle':'Política de privacidad de datos de salud del consumidor de Riov','languageName':'Español (EE. UU.)','path':'es-us'},
}
SWITCHER = {'en':'Language','es':'Idioma','es-us':'Idioma'}

def md_to_html(md: str, meta: dict):
    lines = md.split('\n')
    assert lines[0] == f"# {meta['policyTitle']}", lines[0]
    meta_line = lines[2]
    mark = re.match(r'\*\*(.+?)\*\*', meta_line)
    assert mark and ' · ' in meta_line, meta_line
    last_updated = mark.group(1)
    body = '\n'.join(lines[3:])
    body = re.sub(r'(?m)^  (?=\S)', '    ', body)
    body = re.sub(r'(?m)^(    [^ -].*)\n(- )', r'\1\n\n\2', body)
    html = markdown.markdown(body, extensions=['tables','sane_lists'])
    html = re.sub(r'<a href="http', r'<a target="_blank" rel="noopener noreferrer" href="http', html)
    meta_html = markdown.markdown(meta_line, extensions=['tables','sane_lists']).strip()
    return html, meta_html, last_updated

index = []
for lang, meta in META.items():
    md = (SRC / f'{lang}.md').read_text()
    content, meta_html, last_updated = md_to_html(md, meta)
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
    out = ROOT / 'content' / 'consumer-health' / f'{lang}.ts'
    out.write_text(
        f"import type {{ ConsumerHealthLocale }} from '@/lib/consumerHealth';\n\n"
        f"const locale: ConsumerHealthLocale = {json.dumps(obj, ensure_ascii=False, indent=2)};\n\n"
        f"export default locale;\n"
    )
    index.append((lang, last_updated))
    print('wrote', lang, len(content), last_updated)

(ROOT / 'content' / 'consumer-health' / 'index.ts').write_text(
'''import type { ConsumerHealthLocale } from '@/lib/consumerHealth';
import en from './en';
import es from './es';
import esUs from './es-us';

export const CONSUMER_HEALTH_LOCALES: Record<string, ConsumerHealthLocale> = { en, es, 'es-us': esUs };
export const TRANSLATED_LANGS = ['es', 'es-us'] as const;
export type TranslatedLang = (typeof TRANSLATED_LANGS)[number];
export function getConsumerHealthLocale(lang: string): ConsumerHealthLocale | undefined {
  return CONSUMER_HEALTH_LOCALES[lang];
}
'''
)
print('done')
