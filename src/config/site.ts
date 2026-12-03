import { en } from '../i18n/en';

/**
 * Site-wide facts used by SEO and agent-facing files.
 * Keep the feature list here so llms.txt always matches the website copy.
 */
export const SITE = {
  name: 'Pulsar OS',
  url: 'https://os.inled.es',
  description:
    'Free, open-source Linux editions that copy the workflow of systems people already know, with the full freedom of Linux.',
  github: 'https://github.com/Inled-Pulsar-OS',
  docs: 'https://help.inled.es/docs/pulsar-os/',
  downloads: 'https://downloads-os.inled.es',
  editions: 'https://bittenfruit.inled.es',
  resources: 'https://os.inled.es/resources',
  discord: 'https://link.inled.es/discord',
  matrix: 'https://matrix.to/#/!POXBFohLnmrKwRBxTi:matrix.org?via=matrix.org',
  telegram: 'https://link.inled.es/telegram',
  reddit: 'https://link.inled.es/reddit',
  youtube: 'https://link.inled.es/yt',
  email: 'hi@inled.es',
} as const;

/** Features shown on os.inled.es and in llms.txt. */
export const FEATURES = en.bittenFruit.features.map((feature) => ({
  title: feature.title,
  text: feature.text,
}));
