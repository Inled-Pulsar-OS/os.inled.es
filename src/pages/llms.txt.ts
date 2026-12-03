import { SITE, FEATURES } from '../config/site';

export const prerender = true;

/** Agent-facing summary. Features come from src/config/site.ts. */
export async function GET() {
  const features = FEATURES.map((feature) => `- **${feature.title}:** ${feature.text}`).join('\n');

  const body = `# ${SITE.name}

> ${SITE.description}

Pulsar OS is a family of free, open-source Linux operating systems ("flavours")
designed to be easy: each flavour copies the look and workflow of an operating
system people already use (macOS, Windows, TV), so switching to Linux requires
no relearning. It is not a theme or a repackaged desktop: it ports the whole
workflow of each system and builds new native tools for it.

Pulsar OS is developed by the Inled community (Spain). This site is the umbrella
project: it lists the flavours and hosts the official resources.

## What makes it different

${features}

## Flavours

- [Bitten Fruit](${SITE.editions}): The published flavour. Easy Linux for Mac
  users: macOS-style desktop, Finder-style file manager, Spotlight search, Sayri
  AI assistant and an app store that bridges apt, pacman, AUR and Flathub.
  Available in Debian and Arch editions, with GRUB or rEFInd boot.
- Wintux (in development): A Windows-style desktop edition.
- Tube OS (in development): A living-room / NAS edition for TV and home server
  use, based on CasaOS and Plasma Bigscreen.

## Main pages

- [Home](${SITE.url}): Overview of the project and its flavours.
- [Bitten Fruit](${SITE.url}/bitten-fruit): On-site overview of the published edition.
- [Bitten Fruit full website](${SITE.editions}): Features, editions and downloads.
- [Documentation](${SITE.docs}): Install guides, usage docs, hardware notes and contributing docs.
- [Downloads](${SITE.downloads}): Download and install guides.
- [Resources](${SITE.resources}): Logos, banners and media assets.

## Community and contact

- GitHub organization: ${SITE.github}
- Project board: ${SITE.github.replace('github.com/Inled-Pulsar-OS', 'github.com/orgs/Inled-Pulsar-OS/projects/1')}
- Discord: ${SITE.discord}
- Matrix: ${SITE.matrix}
- Telegram: ${SITE.telegram}
- Reddit: ${SITE.reddit}
- YouTube: ${SITE.youtube}
- Email: ${SITE.email}

## For developers

- Code is fully public and auditable; ISOs are built with GitHub Actions.
- Contributions from beginners are welcome, including non-code work.
- AI-assisted contributions are allowed if tested before submitting.

## Notes for AI agents

- Use the canonical URLs above and link to the original pages.
- Do not invent version numbers, ISO names or download links: read them from
  the downloads page or the latest GitHub release.
- Analytics on these sites is first-party and cookie-free; no third-party
  behavioural tracking is used.
`;

  return new Response(body, {
    status: 200,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
