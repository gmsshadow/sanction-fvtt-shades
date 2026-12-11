# In the Midst of Shades for Sanction (Foundry VTT)

*London, 1840. An age of reason, and nobody believes in ghosts. But the dead no longer move on.*

A Genre Setup module for the [Sanction](https://github.com/gmsshadow/sanction-fvtt) Foundry VTT system, based on *In the Midst of Shades* by Paul Baldowski (Just Crunch Games, 2024).

- Foundry VTT **V14** (verified 14.371), Sanction system **0.2.0** or later
- Pure content: a Genre Setup and compendium packs. No scripts of its own; the system does the work.

## What's inside

| Compendium | Contents |
|---|---|
| Shades: Genre Setup | The genre: Physical, Intellectual and Supernatural; Profession, Diversion and Awakening (d10 each, pick 3 of 8 Abilities, only one supernatural); 3 Hits; Decorum; Ha'penny; Shades Consequences |
| Shades: Genre Guide | Characters, Abilities in Context, Ha'penny, Decorum, Grey Victoriana, Adventures, Menagerie and The Method |
| Shades: Abilities | All 80 Lifepath Abilities with their definitions, supernatural ones in their own folder |
| Shades: Tables | Lifepath, Reaction to a Slip, Dismissive Behaviour, the six Random Hooks tables, The Method and its kickers |
| Shades: Menagerie | Sewer Pig, Spring-heeled, Swell-Mobster, The Beloved, Pall, Horror |
| Shades: Macros | Roll Decorum (selected tokens), Random Hook, The Method |
| Shades: The End of It (GM) | The introductory adventure, outlined for the GM |

### How the mechanics map onto Sanction's building blocks

- **Decorum** is a *Track die* starting at D10. A Falter Steps it Down and rolls a Reaction with the die it was before (`1@die`). Below D4 is a lapse: it adds to the *Lapses in Decorum* counter and, from the second lapse, rolls 1d6 under the count to see if the stay becomes permanent.
- **Ha'penny** is the genre's Fortune, as a personal tally of 2 that refreshes each investigation (adventure). The chat card's *Spend Ha'penny* button re-rolls; Special Gear and Hail a Patterer are spent from the sheet.
- **One supernatural Ability** uses the Lifepath's *restricted Abilities*, enforced in character creation and when learning with experience.
- **The Method** is GM-side: tables and a macro, plus the Horror's *Hard to Kill* special.

## Install

In Foundry's *Install Module* dialog, paste
`https://github.com/gmsshadow/sanction-fvtt-shades/releases/latest/download/module.json](https://raw.githubusercontent.com/gmsshadow/sanction-fvtt-shades/refs/heads/main/module.json`

## Use

1. Create a world with the **Sanction** system and enable **In the Midst of Shades** in *Manage Modules*.
2. The welcome dialog offers **Use In the Midst of Shades**: it imports the genre, makes it active, generates its Abilities, tables and guide in the world, and sets the landing scene. (Or import it from the *Shades: Genre Setup* compendium and press *Make active* in the Genre Builder.)
3. Create characters with the creation wizard, add them to a Party, and play.

## Development

```bash
npm install
npm run build:packs   # regenerate packs/_source from tools/pack-data and compile LevelDB
npm test
```

All content lives in `tools/pack-data/shades.mjs`; `packs/_source` and the LevelDB packs are generated from it and committed, so the repository runs as-is from `Data/modules/sanction-shades`. Publishing a GitHub release runs `.github/workflows/release.yml`, which rebuilds the packs, stamps the version and URLs into `module.json`, and attaches `module.json` and `sanction-shades.zip`.

The genre item follows the format of the Sanction Genre Builder's *Export JSON* and `tools/genre-to-module.mjs` in the system repository, so you can open it in the Genre Builder, change it, and export your own variant.

## Credits

*In the Midst of Shades* and *Sanction* © Paul Baldowski / Just Crunch Games. Writing, development and layout by Paul Baldowski, with influences from Andy Brick and Jim McCarthy; art by MARCINs, JEShields, Paul Baldowski and public domain sources. This is an unofficial fan implementation. See `LICENSE.md`.
