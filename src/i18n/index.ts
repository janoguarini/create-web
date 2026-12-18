import { type Lang } from './config';
import { en, type Dict } from './en';
import { es } from './es';
import { fr } from './fr';
import { it } from './it';
import { pt } from './pt';

const dicts: Record<Lang, Dict> = { en, es, fr, pt, it };

export const getDict = (lang: Lang) => dicts[lang];
