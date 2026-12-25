import { Locale } from '@/lib/i18n';
import { FINANCE_UI_DICT } from '@/lib/ui-dicts/finance';
import { HEALTH_UI_DICT } from '@/lib/ui-dicts/health';
import { OTHER_UI_DICT } from '@/lib/ui-dicts/other';

export type NonEnLocale = Exclude<Locale, 'en'>;
export type UiTranslationMap = Record<string, Partial<Record<NonEnLocale, string>>>;

const COMMON_UI_DICT: UiTranslationMap = {
  // Common chrome & actions
  'Embed this Tool on Your Website': {
    es: 'Incorporar esta herramienta en tu sitio web',
    de: 'Dieses Tool auf Ihrer Website einbetten',
    fr: 'Intégrer cet outil sur votre site web',
    pt: 'Incorporar esta ferramenta no seu site',
    ja: 'このツールをウェブサイトに埋め込む',
  },
  'Copy Code': {
    es: 'Copiar código',
    de: 'Code kopieren',
    fr: 'Copier le code',
    pt: 'Copiar código',
    ja: 'コードをコピー',
  },
  'Copied!': {
    es: '¡Copiado!',
    de: 'Kopiert!',
    fr: 'Copié !',
    pt: 'Copiado!',
    ja: 'コピーしました！',
  },
  'Share This Tool': {
    es: 'Compartir esta herramienta',
    de: 'Dieses Tool teilen',
    fr: 'Partager cet outil',
    pt: 'Compartilhar esta ferramenta',
    ja: 'このツールを共有',
  },
  'Copy Link': {
    es: 'Copiar enlace',
    de: 'Link kopieren',
    fr: 'Copier le lien',
    pt: 'Copiar link',
    ja: 'リンクをコピー',
  },
  'Share on X': {
    es: 'Compartir en X',
    de: 'Auf X teilen',
    fr: 'Partager sur X',
    pt: 'Compartilhar no X',
    ja: 'Xで共有',
  },
  'Calculate': {
    es: 'Calcular',
    de: 'Berechnen',
    fr: 'Calculer',
    pt: 'Calcular',
    ja: '計算する',
  },
  'Reset': {
    es: 'Restablecer',
    de: 'Zurücksetzen',
    fr: 'Réinitialiser',
    pt: 'Redefinir',
    ja: 'リセット',
  },
  'Copy': {
    es: 'Copiar',
    de: 'Kopieren',
    fr: 'Copier',
    pt: 'Copiar',
    ja: 'コピー',
  },
  'Clear': {
    es: 'Limpiar',
    de: 'Löschen',
    fr: 'Effacer',
    pt: 'Limpar',
    ja: 'クリア',
  },
  'Download': {
    es: 'Descargar',
    de: 'Herunterladen',
    fr: 'Télécharger',
    pt: 'Baixar',
    ja: 'ダウンロード',
  },
  'Generate': {
    es: 'Generar',
    de: 'Erzeugen',
    fr: 'Générer',
    pt: 'Gerar',
    ja: '生成する',
  },
  'Result': {
    es: 'Resultado',
    de: 'Ergebnis',
    fr: 'Résultat',
    pt: 'Resultado',
    ja: '結果',
  },
  'Years': {
    es: 'Años',
    de: 'Jahre',
    fr: 'Ans',
    pt: 'Anos',
    ja: '年',
  },
  'Months': {
    es: 'Meses',
    de: 'Monate',
    fr: 'Mois',
    pt: 'Meses',
    ja: 'か月',
  },
  'Days': {
    es: 'Días',
    de: 'Tage',
    fr: 'Jours',
    pt: 'Dias',
    ja: '日',
  },
};

export const UI_TRANSLATIONS: UiTranslationMap = {
  ...COMMON_UI_DICT,
  ...FINANCE_UI_DICT,
  ...HEALTH_UI_DICT,
  ...OTHER_UI_DICT,
};
