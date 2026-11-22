# Cyber-Archive — Lore Bible

Single source of truth for every piece of in-world text in the app. When
adding or editing copy, derive it from this document.

The story is original fiction set in **Night City**, the setting of
Cyberpunk 2077. It uses the setting (districts, corporations, gangs, tech,
slang, currency) but none of its named main characters or main plots.

## Canon rules

- **Allowed:** Night City and its districts, corporations (Arasaka,
  Militech, Kang Tao, Zetatech, Biotechnica...), gangs, fixers as a generic
  figure, ripperdocs, NCPD, MaxTac, Trauma Team, NetWatch, the Net and the
  Blackwall as concepts, nomads as a generic figure, tech, slang and
  eurodollars ("eddies", `€$`).
- **Forbidden:** any named main character from the game or from
  *Edgerunners*, and any of their plots (not even as a reference). No named
  bars or clans tied to those characters. No data about real people.
- When in doubt, invent the character or the place.

## Premise

The site is a **used data shard** bought at a stall in the Kabuki market,
Watson. It belonged to **STATIC**, a netrunner and merc from Heywood, who
left it with a fixer as collateral for a loan she never paid back.

Her younger brother Teo runs a third-hand Zetatech reflex booster she gave
him; it came from one of her own gigs. The chrome starts cracking his mind.
One night the NCPD posts a **cyberpsycho sighting** in Vista del Rey: it is
him, and MaxTac is forty minutes out. STATIC takes the gig herself, pulls it
off the board, clones the signature of Teo's implant into her own deck so
MaxTac's scanners hunt her instead, and gets him out to the Badlands hidden
in a nomad convoy. There is no body in the NCPD records. There is only the
shard.

**Why it can only happen in Night City:** the story runs on the city's own
rules. Cheap chrome drives people mad, MaxTac flatlines cyberpsychos, Trauma
Team only comes for subscribers, and everybody knows that **nobody leaves
Night City**. The whole archive is STATIC's answer to that sentence.

The visitor is whoever bought the shard. They are never named.

## Characters

| Name | Who |
|------|-----|
| **Noemí Arreola — "STATIC"** | 26. Netrunner and solo merc, born in Vista del Rey, Heywood. Has worked for Watson fixers since she was 17. No Trauma Team subscription. Signs every log as "Static". Status: unknown. |
| **Teo Arreola — "Chispa"** | 19. Her younger brother. Fast, funny, reckless. Runs the cracked Zetatech booster. Crosses into the Badlands with the convoy. |
| **Doc Amaya** | Back-alley ripperdoc in Kabuki. Owes STATIC a favor (mission 2) and pays it by installing Teo's booster for free (log 1). Swore the crack was only in the casing. |
| **The fixer** | Unnamed Watson fixer. Posts the gigs, lends STATIC €$ 20,000 for the convoy, and finally sells her shard (mission 5). |

## Timeline

1. STATIC robs a crate of Zetatech reflex boosters from a Tyger Claws van in
   Kabuki. Part of the pay is one booster with a cracked casing. (mission 1)
2. She drags a shot, uninsured courier out of Pacifica to Doc Amaya, because
   Trauma Team won't go there for a non-subscriber. Amaya owes her. (mission 2)
3. Teo turns 19. She gives him the cracked booster; Amaya installs it for
   free. He is faster than her now. (log 1)
4. Teo stops sleeping, hears the city hum. One night the NCPD posts a
   cyberpsycho sighting with his alias. She accepts it first and pulls it
   off the board. (mission 3, log 2)
5. She borrows €$ 20,000 from the fixer for a nomad convoy, leaving her
   shard as collateral, and plans the extraction. (mission 4)
6. At a checkpoint on the Badlands edge she clones Teo's implant signature.
   The convoy crosses with Teo asleep inside; MaxTac's drones come for her.
   (log 3)
7. Three months later: no body, no MaxTac report, no repayment. The fixer
   puts the shard up for sale in Kabuki. (mission 5)

## Where each piece lives

| Surface | File | Piece |
|---------|------|-------|
| Welcome subtitles | `src/components/welcomeScreen.jsx` | Frame: a recovered shard from Kabuki; owner tag STATIC, status unknown. The title **THE NIGHT CITY** never changes. |
| Side text | `src/components/ui/CyberpunkBackground.jsx` | The city's voice: `NOBODY LEAVES NIGHT CITY`. |
| HUD | `src/components/ui/Menu.jsx` | Shard state at closing: level 100 (matches the profile image), street cred 27, `€$ 87` (everything went to the convoy). |
| Profile modal | `src/components/profile.jsx` | STATIC's file card. |
| Missions | `src/content/missions.json` | The outside view: the fixer's board, in order. |
| Decryption logs | `src/content/decryption.json` | The inside view: STATIC's own voice, in order. |
| Final message | `word` of each level | **ONE / OF US / GOT OUT** — STATIC's reply to "nobody leaves Night City". |

**Reading order.** The menu goes Profile → Gallery → Decryption → Mission.
Profile says who she is. The logs tell the story from inside and end on the
final message. The missions retell it from outside and recontextualise it:
the booster came from her own gig, the sighting was Teo, and mission 5
explains how the visitor ended up holding the shard. Every screen also
makes sense on its own.

## Copy constraints

- **Decryption `word`:** ≤ 8 characters (the card binary is generated from
  it as 8-bit ASCII). Uppercase English.
- **Decryption `log`:** header line `LOG 0x0N // Place, time`, a blank line,
  then ~10 short lines (≤ 38 characters, so they don't wrap on a 360 px
  phone) signed `— Static`. The success modal has no scroll: logs must fit
  a 360×640 screen.
- **Mission `title`:** ≤ ~30 characters; the desktop button does not wrap.
- **Mission `reward`:** a string, or a list of short bullet lines.

## The city in this story

- **Heywood / Vista del Rey** — home. Valentinos turf, family blocks, bus
  stops, the NCPD scanner on all night.
- **Watson / Kabuki** — work. Tyger Claws garages, back-alley ripperdocs,
  the market where the shard ends up.
- **Pacifica** — where Trauma Team doesn't go and scavs get there first.
- **The Badlands** — the only way out, through a checkpoint on the edge.

## Currency

Eurodollars, "eddies". Written `€$ 3.000` in Spanish copy and `€$ 87` in
the HUD.

## Access code (welcome screen)

The 12-digit code is `041720910386`. It is not a login and protects nothing:
in the original personal project it was earned through a series of real-life
challenges. The welcome screen shows it in the info popup (the cyan "i" at
the bottom). Do not change the code or the popup.

## Tone

- Noir, tired, dry humor. Neon over rain, never glamour.
- Short sentences. Jargon (chrome, deck, flatline, ripper, merc, gig) is
  texture, not exposition.
- Mission and log copy is in Spanish; HUD/system labels are in English.
- The city is a character: it has rules, it keeps score, it always keeps
  someone.
