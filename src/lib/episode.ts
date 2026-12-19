import type {Lang} from './locale';

type EpisodeData = {
  guest: string;
  guestEn: string;
  affiliation: string;
  affiliationEn?: string;
  title: string;
  titleEn?: string;
  summary: string;
  summaryEn?: string;
  fields: string[];
  fieldsEn?: string[];
  highlights?: string[];
  highlightsEn?: string[];
  primaryLanguage?: 'zh' | 'en';
  status?: 'published' | 'upcoming';
  recordedOn?: Date;
  location?: string;
  locationEn?: string;
  portraitCredit?: string;
  portraitCreditEn?: string;
};

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const SEASON_ZH = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];

export function seasonLabelZh(season: number) {
  return SEASON_ZH[season] ?? String(season);
}

export function isUpcoming(data: {status?: string}) {
  return data.status === 'upcoming';
}

export function formatRecordedOn(date: Date | undefined, lang: Lang) {
  if (!date) return undefined;
  const y = date.getUTCFullYear(), m = date.getUTCMonth(), d = date.getUTCDate();
  return lang === 'en' ? `${MONTHS[m]} ${d}, ${y}` : `${y} 年 ${m + 1} 月 ${d} 日`;
}

export function episodeCopy(data: EpisodeData, lang: Lang) {
  if (lang === 'en') {
    return {
      guest: data.guestEn,
      affiliation: data.affiliationEn ?? data.affiliation,
      title: data.titleEn ?? data.title,
      summary: data.summaryEn ?? data.summary,
      fields: data.fieldsEn ?? data.fields,
      highlights: data.highlightsEn ?? data.highlights ?? [],
      location: data.locationEn ?? data.location,
      credit: data.portraitCreditEn ?? data.portraitCredit,
      recorded: formatRecordedOn(data.recordedOn, 'en')
    };
  }
  return {
    guest: data.guest,
    affiliation: data.affiliation,
    title: data.title,
    summary: data.summary,
    fields: data.fields,
    highlights: data.highlights ?? [],
    location: data.location,
    credit: data.portraitCredit,
    recorded: formatRecordedOn(data.recordedOn, 'zh')
  };
}
