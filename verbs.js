// Verbos irregulares B1 agrupados por patrón mnemotécnico (basado en el vídeo de YouTube)
// source: 'video' = aparece en los pantallazos originales · 'extra' = añadido para B1 completo
window.VERB_GROUPS = [
  {
    name: "Ninjas",
    pattern: "i → a → u",
    description: "Cambio vocálico interno en las tres formas.",
    color: "ninjas",
    verbs: [
      { inf: "sing",  past: "sang",  pp: "sung",  es: "cantar",   source: "video" },
      { inf: "ring",  past: "rang",  pp: "rung",  es: "sonar",    source: "video" },
      { inf: "swim",  past: "swam",  pp: "swum",  es: "nadar",    source: "video" },
      { inf: "drink", past: "drank", pp: "drunk", es: "beber",    source: "video" },
      { inf: "begin", past: "began", pp: "begun", es: "empezar",  source: "video" },
      { inf: "sink",  past: "sank",  pp: "sunk",  es: "hundirse", source: "extra" }
    ]
  },
  {
    name: "Waltz",
    pattern: "X → Y → Y",
    description: "Pasado y participio iguales (1‑2‑2, como los pasos del vals).",
    color: "waltz",
    verbs: [
      { inf: "get",        past: "got",        pp: "got",        es: "coger, conseguir", source: "video" },
      { inf: "sit",        past: "sat",        pp: "sat",        es: "sentarse",         source: "video" },
      { inf: "make",       past: "made",       pp: "made",       es: "hacer",            source: "video" },
      { inf: "say",        past: "said",       pp: "said",       es: "decir",            source: "video" },
      { inf: "have",       past: "had",        pp: "had",        es: "tener",            source: "video" },
      { inf: "win",        past: "won",        pp: "won",        es: "ganar",            source: "video" },
      { inf: "lose",       past: "lost",       pp: "lost",       es: "perder",           source: "video" },
      { inf: "sleep",      past: "slept",      pp: "slept",      es: "dormir",           source: "video" },
      { inf: "tell",       past: "told",       pp: "told",       es: "decir, contar",    source: "extra" },
      { inf: "sell",       past: "sold",       pp: "sold",       es: "vender",           source: "extra" },
      { inf: "find",       past: "found",      pp: "found",      es: "encontrar",        source: "extra" },
      { inf: "feel",       past: "felt",       pp: "felt",       es: "sentir",           source: "extra" },
      { inf: "leave",      past: "left",       pp: "left",       es: "dejar, irse",      source: "extra" },
      { inf: "meet",       past: "met",        pp: "met",        es: "conocer, quedar",  source: "extra" },
      { inf: "spend",      past: "spent",      pp: "spent",      es: "gastar, pasar",    source: "extra" },
      { inf: "send",       past: "sent",       pp: "sent",       es: "enviar",           source: "extra" },
      { inf: "lend",       past: "lent",       pp: "lent",       es: "prestar",          source: "extra" },
      { inf: "build",      past: "built",      pp: "built",      es: "construir",        source: "extra" },
      { inf: "pay",        past: "paid",       pp: "paid",       es: "pagar",            source: "extra" },
      { inf: "hear",       past: "heard",      pp: "heard",      es: "oír",              source: "extra" },
      { inf: "hold",       past: "held",       pp: "held",       es: "sostener",         source: "extra" },
      { inf: "keep",       past: "kept",       pp: "kept",       es: "mantener",         source: "extra" },
      { inf: "mean",       past: "meant",      pp: "meant",      es: "significar",       source: "extra" },
      { inf: "understand", past: "understood", pp: "understood", es: "entender",         source: "extra" },
      { inf: "stand",      past: "stood",      pp: "stood",      es: "estar de pie",     source: "extra" }
    ]
  },
  {
    name: "GHT",
    pattern: "‑ght → ‑ght",
    description: "Todos terminan en ‑ght en pasado y participio.",
    color: "ght",
    verbs: [
      { inf: "bring",  past: "brought",  pp: "brought",  es: "traer",    source: "video" },
      { inf: "buy",    past: "bought",   pp: "bought",   es: "comprar",  source: "video" },
      { inf: "catch",  past: "caught",   pp: "caught",   es: "atrapar",  source: "video" },
      { inf: "fight",  past: "fought",   pp: "fought",   es: "luchar",   source: "video" },
      { inf: "teach",  past: "taught",   pp: "taught",   es: "enseñar",  source: "video" },
      { inf: "think",  past: "thought",  pp: "thought",  es: "pensar",   source: "video" },
      { inf: "seek",   past: "sought",   pp: "sought",   es: "buscar",   source: "extra" }
    ]
  },
  {
    name: "Trillizos",
    pattern: "X → X → X",
    description: "Las tres formas son idénticas. ¡OJO! 'read' se escribe igual pero se pronuncia 'red' en pasado.",
    color: "trillizos",
    verbs: [
      { inf: "cut",    past: "cut",    pp: "cut",    es: "cortar",            source: "video" },
      { inf: "cost",   past: "cost",   pp: "cost",   es: "costar",            source: "video" },
      { inf: "hit",    past: "hit",    pp: "hit",    es: "golpear",           source: "video" },
      { inf: "hurt",   past: "hurt",   pp: "hurt",   es: "doler",             source: "video" },
      { inf: "let",    past: "let",    pp: "let",    es: "permitir",          source: "video" },
      { inf: "put",    past: "put",    pp: "put",    es: "poner",             source: "video" },
      { inf: "read",   past: "read",   pp: "read",   es: "leer (suena 'red')", source: "video" },
      { inf: "set",    past: "set",    pp: "set",    es: "poner, establecer", source: "extra" },
      { inf: "shut",   past: "shut",   pp: "shut",   es: "cerrar",            source: "extra" },
      { inf: "spread", past: "spread", pp: "spread", es: "extender",          source: "extra" },
      { inf: "burst",  past: "burst",  pp: "burst",  es: "estallar",          source: "extra" }
    ]
  },
  {
    name: "Capicúa",
    pattern: "X → Y → X",
    description: "El participio vuelve a la forma del infinitivo (1‑2‑1).",
    color: "capicua",
    verbs: [
      { inf: "come",   past: "came",   pp: "come",   es: "venir",      source: "video" },
      { inf: "become", past: "became", pp: "become", es: "convertirse", source: "video" },
      { inf: "run",    past: "ran",    pp: "run",    es: "correr",     source: "video" }
    ]
  },
  {
    name: "Campeones",
    pattern: "‑oe → ‑oken",
    description: "Patrón vocálico o + participio en ‑(o)ken/-(o)sen.",
    color: "campeones",
    verbs: [
      { inf: "break",  past: "broke",  pp: "broken",  es: "romper",    source: "video" },
      { inf: "freeze", past: "froze",  pp: "frozen",  es: "congelar",  source: "video" },
      { inf: "speak",  past: "spoke",  pp: "spoken",  es: "hablar",    source: "video" },
      { inf: "steal",  past: "stole",  pp: "stolen",  es: "robar",     source: "video" },
      { inf: "wake",   past: "woke",   pp: "woken",   es: "despertar", source: "video" },
      { inf: "choose", past: "chose",  pp: "chosen",  es: "elegir",    source: "video" }
    ]
  },
  {
    name: "Los Flow",
    pattern: "‑ow → ‑ew → ‑own",
    description: "Cambio rítmico ow‑ew‑own (típico de 'fly, blow, know…').",
    color: "flow",
    verbs: [
      { inf: "blow",  past: "blew",   pp: "blown",  es: "soplar",  source: "video" },
      { inf: "fly",   past: "flew",   pp: "flown",  es: "volar",   source: "video" },
      { inf: "grow",  past: "grew",   pp: "grown",  es: "crecer",  source: "video" },
      { inf: "know",  past: "knew",   pp: "known",  es: "saber",   source: "video" },
      { inf: "throw", past: "threw",  pp: "thrown", es: "tirar",   source: "video" },
      { inf: "draw",  past: "drew",   pp: "drawn",  es: "dibujar", source: "extra" },
      { inf: "show",  past: "showed", pp: "shown",  es: "mostrar (pasado regular)", source: "extra" }
    ]
  },
  {
    name: "Familia ‑EN",
    pattern: "X → Y → Z‑en",
    description: "Tres formas distintas y el participio acaba en ‑en. La familia más numerosa fuera de Waltz.",
    color: "en",
    verbs: [
      { inf: "eat",     past: "ate",     pp: "eaten",     es: "comer",     source: "extra" },
      { inf: "give",    past: "gave",    pp: "given",     es: "dar",       source: "extra" },
      { inf: "take",    past: "took",    pp: "taken",     es: "tomar, llevarse", source: "extra" },
      { inf: "write",   past: "wrote",   pp: "written",   es: "escribir",  source: "extra" },
      { inf: "drive",   past: "drove",   pp: "driven",    es: "conducir",  source: "extra" },
      { inf: "ride",    past: "rode",    pp: "ridden",    es: "montar",    source: "extra" },
      { inf: "rise",    past: "rose",    pp: "risen",     es: "subir, levantarse", source: "extra" },
      { inf: "hide",    past: "hid",     pp: "hidden",    es: "esconder",  source: "extra" },
      { inf: "bite",    past: "bit",     pp: "bitten",    es: "morder",    source: "extra" },
      { inf: "shake",   past: "shook",   pp: "shaken",    es: "sacudir",   source: "extra" },
      { inf: "fall",    past: "fell",    pp: "fallen",    es: "caer",      source: "extra" },
      { inf: "forget",  past: "forgot",  pp: "forgotten", es: "olvidar",   source: "extra" },
      { inf: "forgive", past: "forgave", pp: "forgiven",  es: "perdonar",  source: "extra" },
      { inf: "swear",   past: "swore",   pp: "sworn",     es: "jurar",     source: "extra" },
      { inf: "wear",    past: "wore",    pp: "worn",      es: "llevar puesto", source: "extra" },
      { inf: "tear",    past: "tore",    pp: "torn",      es: "rasgar",    source: "extra" }
    ]
  },
  {
    name: "Caosámicos",
    pattern: "sin patrón",
    description: "Los 4 más comunes del idioma y los más rebeldes: cada uno va a su aire. Memorizar y rezar.",
    color: "caos",
    verbs: [
      { inf: "be", past: "was / were", pp: "been", es: "ser, estar", source: "extra" },
      { inf: "do", past: "did",        pp: "done", es: "hacer",      source: "extra" },
      { inf: "go", past: "went",       pp: "gone", es: "ir",         source: "extra" },
      { inf: "see", past: "saw",       pp: "seen", es: "ver",        source: "extra" }
    ]
  }
];
