/*
 * Art manifest — one place for every art path the site uses.
 * Paths are RELATIVE (no leading slash) so they resolve both at
 * localhost root and under a GitHub Pages project site (/<repo>/).
 *
 * Drop the files in with these exact names and casing; nothing
 * else needs wiring. `node tools/check-assets.mjs` reads this file.
 *
 * group: "lead" | "regular" | "arrival"
 *
 * Alt text sticks to what the brief states about each design.
 * Once the real art is in, tighten any line to match the card.
 */
window.LW_ART = {
  hero: {
    src: "public/art/hero/PENDING_TAB_HERO.webp",
    alt: "Abby, the fruit-bat demon bartender of the Pending Tab, making her first appearance at the bar."
  },

  shimmy: {
    // Default still shown in the shimmy slot (Abby's talking still).
    still: "public/art/talking/ABBY_TALKING.webp",
    stillAlt: "Abby behind the bar, mid-sentence.",
    // Approved SLOW loop. The GIF is an optional fallback.
    webp: "public/art/abby/ABBY_DANCE_SLOW.webp",
    gif: "public/art/abby/ABBY_DANCE_SLOW.gif",
    alt: "Animated loop: Abby behind the bar, swaying slowly and rolling one shoulder forward, then the other, in a tipsy shimmy."
  },

  characters: [
    {
      key: "ABBY",
      name: "Abaddon “Abby”",
      title: "Bartender of the Pending Tab",
      group: "lead",
      bio: "Fruit-bat demon, gifted at mixing drinks and disastrous at holding them. Cocky at opening. Mortified when she remembers what happened.",
      line: "I am completely fine. You’re very pretty, by the way. Is that a receipt?",
      entrance: "public/art/entrances/ABBY_FIRST_APPEARANCE.webp",
      entranceAlt: "Abby’s first-appearance card: a fruit-bat demon bartender at the Pending Tab.",
      talking: "public/art/talking/ABBY_TALKING.webp",
      talkingAlt: "Abby talking."
    },
    {
      key: "LUCY",
      name: "Lucifer “Lucy”",
      title: "Archdemon of Pride",
      group: "lead",
      bio: "Goat demon in an imposing coat thrown over pyjamas and slippers. She came because her cousin didn’t text back, and she would like that noted.",
      line: "Seventeen unread messages, Abaddon. Seventeen.",
      entrance: "public/art/entrances/LUCY_FIRST_APPEARANCE.webp",
      entranceAlt: "Lucy’s first-appearance card: a goat demon in a long, imposing coat over pyjamas and slippers.",
      talking: "public/art/talking/LUCY_TALKING.webp",
      talkingAlt: "Lucy talking."
    },
    {
      key: "BEA",
      name: "Beelzebub “Bea”",
      title: "Archdemon of Gluttony",
      group: "lead",
      bio: "Rat demon in a teal bomber. Brings chips, feeds the room, and always notices who hasn’t eaten yet.",
      line: "Nobody makes big decisions on an empty stomach. Chip?",
      entrance: "public/art/entrances/BEA_FIRST_APPEARANCE.webp",
      entranceAlt: "Bea’s first-appearance card: a rat demon in a teal bomber jacket.",
      talking: "public/art/talking/BEA_TALKING.webp",
      talkingAlt: "Bea talking."
    },

    {
      key: "LEGION",
      name: "Legion",
      title: "The Usual, Please",
      group: "regular",
      bio: "A gaggle of imps sharing one bowling shirt. They have been ordering “the usual” for years and have never once agreed on what it is.",
      line: "The usual. No — the other usual. No—",
      entrance: "public/art/entrances/LEGION_FIRST_APPEARANCE.webp",
      entranceAlt: "Legion’s first-appearance card: a gaggle of imps sharing one bowling shirt.",
      talking: "public/art/talking/LEGION_TALKING.webp",
      talkingAlt: "Legion talking, several imps at once."
    },
    {
      key: "LIVVY",
      name: "Leviathan “Livvy”",
      title: "Archdemon of Envy",
      group: "regular",
      bio: "Little anglerfish woman with a huge water jug and a reflection the size of a cathedral. She’s been coming here longer than anyone will admit.",
      line: "I had that stool before it was a stool.",
      entrance: "public/art/entrances/LIVVY_FIRST_APPEARANCE.webp",
      entranceAlt: "Livvy’s first-appearance card: a small anglerfish woman with a huge water jug.",
      talking: "public/art/talking/LIVVY_TALKING.webp",
      talkingAlt: "Livvy talking."
    },
    {
      key: "MAMI",
      name: "Mammon “Mami”",
      title: "Archdemon of Greed",
      group: "regular",
      bio: "Magpie in pinstripes. Owns the till, not the bar — and the till is currently holding something very interesting.",
      line: "Property is property, darling. Even the shiny, unsigned kind.",
      entrance: "public/art/entrances/MAMI_FIRST_APPEARANCE.webp",
      entranceAlt: "Mami’s first-appearance card: a magpie demon in pinstripes.",
      talking: "public/art/talking/MAMI_TALKING.webp",
      talkingAlt: "Mami talking."
    },
    {
      key: "LAZARUS",
      name: "Lazarus",
      title: "Infernal Barrister",
      group: "regular",
      bio: "Vetāla with a legal precedent for everything, and a long story before every precedent.",
      line: "There is precedent. Pull up a chair; it’s a long one.",
      entrance: "public/art/entrances/LAZARUS_FIRST_APPEARANCE.webp",
      entranceAlt: "Lazarus’s first-appearance card: a vetāla barrister.",
      talking: "public/art/talking/LAZARUS_TALKING.webp",
      talkingAlt: "Lazarus talking."
    },
    {
      key: "CAIN",
      name: "Cain",
      title: "Hell’s Night-Shift Cabbie",
      group: "regular",
      bio: "Two-headed nuckelavee in hi-vis. Ginger beer on shift. Both faces hate small talk equally.",
      line: "Ginger beer. No, we don’t want to talk about it. Either of us.",
      entrance: "public/art/entrances/CAIN_FIRST_APPEARANCE.webp",
      entranceAlt: "Cain’s first-appearance card: a two-headed nuckelavee in hi-vis.",
      talking: "public/art/talking/CAIN_TALKING.webp",
      talkingAlt: "Cain talking."
    },

    {
      key: "DELILAH",
      name: "Delilah",
      title: "Hell’s Liquor Inspector",
      group: "arrival",
      bio: "Will-o’-the-wisp with pearl glasses and violet smoke bows, a floating martini at one side and a clipboard at the other.",
      line: "Just a routine visit. Do carry on as if I’m not writing anything down.",
      entrance: "public/art/entrances/DELILAH_FIRST_APPEARANCE.webp",
      entranceAlt: "Delilah’s first-appearance card: a glowing will-o’-the-wisp in pearl glasses and violet smoke bows, a martini and clipboard floating beside her.",
      talking: "public/art/talking/DELILAH_TALKING.webp",
      talkingAlt: "Delilah talking."
    },
    {
      key: "JEZEBEL",
      name: "Jezebel",
      title: "Dive Bar Critic",
      group: "arrival",
      bio: "Akaname in muddy rain gear. Judges every bar by the character of its grime, and has opinions about yours.",
      line: "Mm. Honest grime. Four stars, pending the bathroom.",
      entrance: "public/art/entrances/JEZEBEL_FIRST_APPEARANCE.webp",
      entranceAlt: "Jezebel’s first-appearance card: an akaname in muddy rain gear.",
      talking: "public/art/talking/JEZEBEL_TALKING.webp",
      talkingAlt: "Jezebel talking."
    },
    {
      key: "BATHSHEBA",
      name: "Bathsheba",
      title: "Hell’s Fire Marshal",
      group: "arrival",
      bio: "Fire serpent with precise opinions about smoke: which kind, how much, and whose fault it is.",
      line: "That’s decorative smoke. I can tell. I’m allowing it.",
      entrance: "public/art/entrances/BATHSHEBA_FIRST_APPEARANCE.webp",
      entranceAlt: "Bathsheba’s first-appearance card: a fire serpent.",
      talking: "public/art/talking/BATHSHEBA_TALKING.webp",
      talkingAlt: "Bathsheba talking."
    },
    {
      key: "NIA",
      name: "Satanial “Nia”",
      title: "Archdemon of Wrath",
      group: "arrival",
      bio: "Secretarybird demon, devastatingly polite about an inadequate ice cube. Not to be confused with Lucy, ever.",
      line: "No, no, it’s lovely. It’s just that this ice is… small.",
      entrance: "public/art/entrances/NIA_FIRST_APPEARANCE.webp",
      entranceAlt: "Nia’s first-appearance card: a poised secretarybird demon.",
      talking: "public/art/talking/NIA_TALKING.webp",
      talkingAlt: "Nia talking."
    }
  ]
};
