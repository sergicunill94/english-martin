// Unit practice pages (Use of English, Reading, Listening, Writing, Speaking). All texts and sentences are original.
// Keep ids (u1…u12) and the order of exercises stable once Martín has used a page: answers are keyed by page id and exercise index.
window.UNITS = [
// ───────────────────────────── UNIT 1 ─────────────────────────────
{
  id: "u1", title: "Unit 1 · Hobbies and free time",
  theory: [
    { at: 0, title: "Words: hobbies", img: "1F3B8",
      rule: "Things we do in our free time. [[Cosas que hacemos en nuestro tiempo libre.]]",
      cards: [
        { img: "1F3B8", en: "play an instrument", es: "tocar un instrumento" },
        { img: "1F3AE", en: "play online games", es: "jugar a juegos en línea" },
        { img: "26BD", en: "play a sport", es: "hacer un deporte" },
        { img: "1F4F7", en: "take photos", es: "hacer fotos" },
        { img: "1F4BB", en: "write a blog", es: "escribir un blog" },
        { img: "1F436", en: "keep a pet", es: "tener una mascota" },
        { img: "1F3F7", en: "collect things", es: "coleccionar cosas" },
        { img: "1F465", en: "be in a club", es: "estar en un club" },
        { img: "1F483", en: "dance", es: "bailar" },
        { img: "1F373", en: "cook", es: "cocinar" },
        { img: "1F3A8", en: "draw", es: "dibujar" },
        { img: "1F4D6", en: "read", es: "leer" }
      ]
    },
    { at: 2, title: "Present simple", img: "1F4C5",
      rule: "We use the present simple for things we do **every day, every week, always**. [[Usamos el presente simple para cosas que hacemos cada día, cada semana, siempre.]]",
      table: { head: ["", "✓ Positive", "✗ Negative", "? Question"], rows: [
        ["I / you / we / they", "I **play** tennis.", "I **don't play** tennis.", "**Do** you **play** tennis?"],
        ["he / she / it", "She **plays** tennis.", "She **doesn't play** tennis.", "**Does** she **play** tennis?"]
      ]},
      examples: [ "Do you like music? — **Yes, I do.** / **No, I don't.**", "Does he cook? — **Yes, he does.** / **No, he doesn't.**" ],
      careful: [
        "he / she / it + **-s**: play → plays, read → reads.",
        "-sh, -ch, -ss, -x, -o + **-es**: watch → watches, go → goes, do → does.",
        "consonant + y → **-ies**: study → studies. But play → plays.",
        "Negative and question: no -s! She doesn't **play**. Does she **play**?"
      ]
    },
    { at: 5, title: "like + -ing · How often?", img: "2764",
      rule: "After **like, love, enjoy, hate, can't stand** we use the **-ing** form. [[Después de like, love, enjoy, hate, can't stand usamos la forma -ing.]]",
      steps: [
        "I **love** dancing. ❤️❤️",
        "I **like** reading. ❤️",
        "I **don't like** cooking. 😐",
        "I **hate** / **can't stand** tidying up. 😡"
      ],
      table: { head: ["always", "usually", "often", "sometimes", "occasionally", "rarely", "never"], rows: [
        ["100%", "90%", "70%", "50%", "30%", "10%", "0%"]
      ]},
      careful: [
        "Spelling: dance → danc**ing**, swim → swi**mm**ing, write → writ**ing**.",
        "The adverb goes **before** the verb: I **always** walk to school.",
        "But **after** am / is / are: I'm **never** late."
      ]
    },
    { at: 9, title: "Reading: Pablo's crazy collection", voice: "teen_boy", img: "1F4D6", reading: true,
      text: [
        { img: "1F466", p: "Hi! I'm Pablo and I'm thirteen. I live in Valencia with my mum, my dad and my little sister, Ana." },
        { img: "1F3F7", p: "I've got a very unusual hobby. I collect football socks! I've got fifty-two pairs from teams all over the world." },
        { img: "1F9E6", p: "My favourite pair is from a team in Brazil. They're yellow and green. I never wear them. They stay in a special box under my bed." },
        { img: "1F4BB", p: "I also write a blog about my collection. People from other countries often send me photos of their socks." },
        { img: "1F467", p: "My sister thinks my hobby is really strange. She loves dancing and she goes to a dance club twice a week." },
        { img: "1F604", p: "What about you? Do you collect anything? Write and tell me!" }
      ]
    },
    { at: 11, title: "Listening: What do you do after school?", img: "1F3A7", listen: true,
      text: [
        { v: "bf_lily:kid", p: "Hi, I'm Emma. After school I usually play the guitar. I'm in a music club on Tuesdays and Thursdays. I love it!" },
        { v: "bm_fable:kid", p: "Hello, my name's Jack. I don't play an instrument. I love sport. I play basketball three times a week, and at the weekend I go swimming." },
        { v: "bf_alice:kid", p: "Hi, I'm Mia. I've got a dog called Max, so every afternoon I take him to the park. I also take lots of photos of him. I never play online games. I think they're boring." }
      ]
    },
    { at: 13, title: "Writing: My week", voice: "teen_girl", img: "1F4DD", reading: true,
      rule: "Read Nora's text. Then write about **your** week. [[Lee el texto de Nora. Luego escribe sobre tu semana.]]",
      text: [
        { img: "1F467", p: "On Mondays I usually go to my art club. I love drawing! On Wednesdays I play volleyball with my friends." },
        { img: "1F4F7", p: "At the weekend I often take photos in the park. I never get up early on Sundays. I can't stand getting up early!" }
      ]
    },
    { at: 14, title: "Write it!", img: "270F", rule: "Now you write. Write the whole answer and check your spelling! [[Ahora escribes tú. Escribe la respuesta entera y revisa la ortografía.]]" },
    { at: 17, title: "Speaking", img: "1F4AC",
      rule: "Answer Sergi's questions. Give long answers! [[Responde a las preguntas de Sergi. ¡Da respuestas largas!]]",
      examples: [
        "What do you usually do after school?",
        "Do you play an instrument?",
        "What do you love doing at the weekend?",
        "What can't you stand doing?",
        "How often do you play football?",
        "Does your best friend have an unusual hobby?"
      ],
      careful: [ "Useful: I usually… · I love …ing · I never… · Once a week / twice a week · I think it's fun / boring." ]
    }
  ],
  ex: [
    { k: 0, topic: "Use of English · Hobbies", type: "choice", title: "Look at the picture. Choose the correct words.", help: "[[Mira el dibujo. Elige las palabras correctas.]]", items: [
      { img: "1F3B8", q: "I ___ the guitar.", o: ["play", "take", "keep"], a: 0 },
      { img: "1F4F7", q: "She likes taking ___.", o: ["blogs", "photos", "pets"], a: 1 },
      { img: "1F436", q: "We keep a ___.", o: ["club", "sport", "pet"], a: 2 },
      { img: "1F4BB", q: "He writes a ___.", o: ["blog", "photo", "game"], a: 0 },
      { img: "1F465", q: "I'm in a chess ___.", o: ["sport", "club", "pet"], a: 1 },
      { img: "1F3F7", q: "My dad collects ___.", o: ["stamps", "dance", "cook"], a: 0 }
    ]},
    { k: "w0", topic: "Use of English · Hobbies", type: "write", title: "Now write the words.", help: "[[Ahora escribe las palabras.]] The letters help you.", items: [
      { img: "1F4F7", q: "I love taking ___.", a: ["photos"], h: "p _ _ _ _ _" },
      { img: "1F3B8", q: "He plays the ___.", a: ["guitar"], h: "g _ _ _ _ _" },
      { img: "1F408", q: "We keep a ___. It's a cat.", a: ["pet"], h: "p _ _" },
      { img: "1F4BB", q: "My sister writes a ___.", a: ["blog"], h: "b _ _ _" },
      { img: "1F465", q: "I'm in a football ___.", a: ["club"], h: "c _ _ _" },
    ] },
    { k: 1, topic: "Use of English · Present simple", type: "choice", title: "Choose the correct word.", help: "[[Elige la palabra correcta.]]", items: [
      { q: "My sister ___ the piano.", o: ["play", "plays"], a: 1 },
      { q: "We ___ to school by bus.", o: ["go", "goes"], a: 0 },
      { q: "My dad ___ like football.", o: ["don't", "doesn't"], a: 1 },
      { q: "___ you speak English?", o: ["Do", "Does"], a: 0 },
      { q: "___ Tom live near you?", o: ["Do", "Does"], a: 1 },
      { q: "They ___ watch TV in the morning.", o: ["don't", "doesn't"], a: 0 }
    ]},
    { k: "w1", topic: "Use of English · Present simple", type: "write", title: "Now write the correct word.", help: "[[Ahora escribe la palabra correcta.]] he / she / it → -s · don't / doesn't · Do / Does", items: [
      { q: "My brother ___ the drums. (play)", a: ["plays"] },
      { q: "They ___ to the park on Sundays. (go)", a: ["go"] },
      { q: "Does she ___ English? (speak)", a: ["speak"] },
      { q: "My mum ___ like cats. (not)", a: ["doesn't"] },
      { q: "___ you like pizza? (Do / Does)", a: ["Do"] },
    ] },
    { k: 2, topic: "Use of English · Present simple", type: "write", title: "Write the verb with -s, -es or -ies.", help: "[[Escribe el verbo con -s, -es o -ies.]] Example: play → plays", items: [
      { q: "Tom ___ TV every evening. (watch)", a: ["watches"] },
      { q: "She ___ English at school. (study)", a: ["studies"] },
      { q: "My brother ___ to bed at ten. (go)", a: ["goes"] },
      { q: "Lucy ___ a blog about cats. (write)", a: ["writes"] },
      { q: "He ___ his homework after dinner. (do)", a: ["does"] }
    ]},
    { k: 3, topic: "Use of English · like + -ing", type: "choice", title: "Choose the correct word.", help: "[[Elige la palabra correcta.]]", items: [
      { q: "I love ___ photos.", o: ["take", "taking", "takes"], a: 1 },
      { q: "She can't stand ___ up early.", o: ["getting", "get", "gets"], a: 0 },
      { q: "Do you enjoy ___?", o: ["swim", "swiming", "swimming"], a: 2 },
      { q: "My mum hates ___ the washing-up.", o: ["do", "doing", "does"], a: 1 },
      { q: "We like ___ in the kitchen.", o: ["cooking", "cook", "cooks"], a: 0 }
    ]},
    { k: "w3", topic: "Use of English · like + -ing", type: "write", title: "Now write the verb with -ing.", help: "[[Ahora escribe el verbo con -ing.]] swim → swimming · dance → dancing", items: [
      { q: "I love ___ in the sea. (swim)", a: ["swimming"] },
      { q: "She hates ___ her room. (tidy)", a: ["tidying"] },
      { q: "Do you like ___? (dance)", a: ["dancing"] },
      { q: "We enjoy ___ cakes. (make)", a: ["making"] },
      { q: "He can't stand ___ early. (get up)", a: ["getting up"] },
    ] },
    { k: 4, topic: "Use of English · How often?", type: "order", title: "Put the words in order to make a sentence.", help: "[[Ordena las palabras para formar una frase.]]", items: [
      { w: "I always walk to school" },
      { w: "She is never late" },
      { w: "We usually play football on Saturdays" },
      { w: "He sometimes reads comics in bed" },
      { w: "They don't often go to the cinema" }
    ]},
    { k: 5, topic: "Use of English · WordWise: have", type: "match", title: "Match the sentences.", help: "[[Une las frases.]]", pairs: [
      ["I'm really tired.", "Have a rest!"],
      ["My hands are dirty.", "Have a shower!"],
      ["We're going to a party.", "Have a good time!"],
      ["I can't open the door.", "Do you have a problem?"],
      ["It's eight o'clock.", "Let's have dinner!"]
    ]},
    { k: 6, topic: "Reading", type: "choice", title: "Read the text. Are the sentences true or false?", help: "[[Lee el texto. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "Pablo is thirteen.", o: ["True", "False"], a: 0 },
      { q: "He collects football shirts.", o: ["True", "False"], a: 1 },
      { q: "He's got fifty-two pairs.", o: ["True", "False"], a: 0 },
      { q: "He often wears his favourite pair.", o: ["True", "False"], a: 1 },
      { q: "He writes a blog about his collection.", o: ["True", "False"], a: 0 },
      { q: "Ana loves football socks.", o: ["True", "False"], a: 1 }
    ]},
    { k: 7, topic: "Reading", type: "choice", title: "Read the text again. Choose the correct answer.", help: "[[Vuelve a leer el texto. Elige la respuesta correcta.]]", items: [
      { q: "Where are his favourite socks from?", o: ["Spain", "Brazil", "England"], a: 1 },
      { q: "Where are they?", o: ["In a box under his bed", "In his school bag", "On his feet"], a: 0 },
      { q: "What do people send him?", o: ["Socks", "Money", "Photos"], a: 2 },
      { q: "How often does Ana go to her dance club?", o: ["Once a week", "Twice a week", "Every day"], a: 1 }
    ]},
    { k: 8, topic: "Listening", type: "choice", title: "Listen. Choose the correct answer.", help: "[[Escucha. Elige la respuesta correcta.]]", items: [
      { q: "What does Emma play?", o: ["The piano", "The guitar", "Basketball"], a: 1 },
      { q: "When is Emma's music club?", o: ["Tuesdays and Thursdays", "Mondays and Fridays", "Every day"], a: 0 },
      { q: "How often does Jack play basketball?", o: ["Once a week", "Twice a week", "Three times a week"], a: 2 },
      { q: "What's the name of Mia's dog?", o: ["Max", "Jack", "Rex"], a: 0 }
    ]},
    { k: 9, topic: "Listening", type: "match", title: "Listen again. Match the people and their hobbies.", help: "[[Vuelve a escuchar. Une a las personas con sus aficiones.]]", pairs: [
      ["Emma", "plays the guitar"],
      ["Jack", "goes swimming at the weekend"],
      ["Mia", "takes photos of her dog"]
    ]},
    { k: 10, topic: "Writing", type: "write", title: "Write about your week.", help: "[[Escribe sobre tu semana.]] Use: usually, often, never, love …ing", items: [
      { img: "1F4C5", q: "On Mondays I usually ___", free: true },
      { img: "2764", q: "I love ___", free: true },
      { img: "1F6AB", q: "I never ___", free: true },
      { img: "1F621", q: "I can't stand ___", free: true }
    ]},
    { k: 11, topic: "Write it! · Hobbies", type: "write", title: "Look at the picture. Write the word.", help: "[[Mira el dibujo. Escribe la palabra.]] The letters help you.", items: [
      { img: "1F3B9", q: "I play the ___.", a: ["piano"], h: "p _ _ _ _" },
      { img: "1F3A3", q: "My grandpa goes ___ on Sundays.", a: ["fishing"], h: "f _ _ _ _ _ _" },
      { img: "1F3AE", q: "We play computer ___.", a: ["games"], h: "g _ _ _ _" },
      { img: "1F3A4", q: "She ___ in a band.", a: ["sings"], h: "s _ _ _ _" },
      { img: "1F6B2", q: "I ride my ___ to the park.", a: ["bike"], h: "b _ _ _" },
    ] },
    { k: 12, topic: "Write it! · Present simple", type: "write", title: "Write the correct form of the verb.", help: "[[Escribe la forma correcta del verbo.]] he / she / it → -s", items: [
      { q: "My brother ___ basketball on Saturdays. (play)", a: ["plays"] },
      { q: "We ___ in the park after school. (skate)", a: ["skate"] },
      { q: "Lucy ___ her homework in the evening. (do)", a: ["does"] },
      { q: "My cat ___ all day! (sleep)", a: ["sleeps"] },
      { q: "Dad ___ dinner on Fridays. (cook)", a: ["cooks"] },
    ] },
    { k: 13, topic: "Write it! · Present simple", type: "write", title: "Make the sentences negative. Write the whole sentence.", help: "[[Haz las frases negativas. Escribe la frase entera.]] don't / doesn't", items: [
      { q: "I like swimming. → ___", a: ["I don't like swimming."] },
      { q: "She plays the guitar. → ___", a: ["She doesn't play the guitar."] },
      { q: "We go to the club on Mondays. → ___", a: ["We don't go to the club on Mondays."] },
      { q: "Tom collects stamps. → ___", a: ["Tom doesn't collect stamps."] },
      { q: "They watch TV in the morning. → ___", a: ["They don't watch TV in the morning."] },
    ] },
  ]
},
// ───────────────────────────── UNIT 2 ─────────────────────────────
{
  id: "u2", title: "Unit 2 · Shops and clothes",
  theory: [
    { at: 0, title: "Words: shops and clothes", img: "1F6CD",
      cards: [
        { img: "1F4F0", en: "newsagent's", es: "quiosco" },
        { img: "1F48A", en: "chemist's", es: "farmacia" },
        { img: "1F4DA", en: "bookshop", es: "librería" },
        { img: "1F3EC", en: "department store", es: "grandes almacenes" },
        { img: "1F6D2", en: "supermarket", es: "supermercado" },
        { img: "26BD", en: "sports shop", es: "tienda de deportes" }
      ],
      cards2title: "Clothes",
      cards2: [
        { img: "1F455", en: "a T-shirt", es: "una camiseta" },
        { img: "1F456", en: "jeans", es: "vaqueros" },
        { img: "1F457", en: "a dress", es: "un vestido" },
        { img: "1F9E5", en: "a jacket", es: "una chaqueta" },
        { img: "1F45F", en: "trainers", es: "zapatillas de deporte" },
        { img: "1F462", en: "boots", es: "botas" },
        { img: "1F9E3", en: "a scarf", es: "una bufanda" },
        { img: "1F9E2", en: "a cap", es: "una gorra" }
      ]
    },
    { at: 4, title: "Present continuous", img: "1F440",
      rule: "We use the present continuous for things that are happening **now**. [[Usamos el presente continuo para cosas que están pasando ahora.]]",
      table: { head: ["", "✓ Positive", "✗ Negative", "? Question"], rows: [
        ["I", "I'**m** play**ing**.", "I'm **not** playing.", "**Am** I playing?"],
        ["he / she / it", "She'**s** read**ing**.", "She **isn't** reading.", "**Is** she reading?"],
        ["you / we / they", "They'**re** runn**ing**.", "They **aren't** running.", "**Are** they running?"]
      ]},
      examples: [ "What are you doing? — **I'm doing** my homework.", "Is it raining? — **Yes, it is.** / **No, it isn't.**" ],
      careful: [ "make → mak**ing** · run → ru**nn**ing · sit → si**tt**ing", "Words for now: **now, right now, at the moment, today, look!**" ]
    },
    { at: 7, title: "Present simple or present continuous?", img: "2696",
      table: { head: ["Present simple", "Present continuous"], rows: [
        ["Every day, usually, always, never", "Now, at the moment, today, look!"],
        ["I **usually wear** jeans.", "Today I**'m wearing** a dress."],
        ["He **plays** football on Saturdays.", "Look! He**'s playing** football now."]
      ]},
      rule2: "**look, sound, smell, taste** + adjective: That jacket **looks** great! The pizza **smells** good! [[look, sound, smell, taste + adjetivo.]]",
      careful: [ "Some verbs are almost never in -ing: **know, like, want, need, understand**. I **know** the answer (not: I'm knowing)." ]
    },
    { at: 10, title: "Reading: Saturday at the market", voice: "teen_girl", img: "1F4D6", reading: true,
      text: [
        { img: "1F467", p: "Hi, it's Sofia! It's Saturday morning and I'm writing this on my phone. I'm at the market with my grandma." },
        { img: "1F6D2", p: "Every Saturday my grandma buys fruit and vegetables here. They're cheap and they taste great." },
        { img: "1F455", p: "Today I'm looking for a T-shirt. There's a stall with second-hand clothes. A green T-shirt is only three euros!" },
        { img: "1F3B8", p: "A man is playing the guitar next to the stall and some children are dancing. It sounds fantastic." },
        { img: "1F4B6", p: "I usually spend my money on books, but today I'm buying the T-shirt. I love markets!" }
      ]
    },
    { at: 12, title: "Listening: In a shop", img: "1F3A7", listen: true, cast: { "Shop assistant": "bf_isabella", "Boy": "bm_fable:kid" },
      text: [
        { p: "Shop assistant: Hello. Can I help you?" },
        { p: "Boy: Yes, please. I'm looking for a jacket." },
        { p: "Shop assistant: What size do you take?" },
        { p: "Boy: Medium, please. Have you got this one in blue?" },
        { p: "Shop assistant: Yes, we have. Here you are." },
        { p: "Boy: Can I try it on?" },
        { p: "Shop assistant: Of course." },
        { p: "Boy: It's very nice. How much is it?" },
        { p: "Shop assistant: It's thirty-five pounds." },
        { p: "Boy: OK, I'll take it. Thank you!" }
      ]
    },
    { at: 14, title: "Writing: A message to a friend", voice: "teen_boy", img: "1F4DD", reading: true,
      rule: "Read Max's message. Then write a message: where are you and what are you doing? [[Lee el mensaje de Max. Luego escribe un mensaje: ¿dónde estás y qué estás haciendo?]]",
      text: [
        { img: "1F466", p: "Hi Leo! I'm in town with my dad. We're at a sports shop. Dad is looking for new trainers and I'm trying on a football shirt. It looks great! See you later, Max." }
      ]
    },
    { at: 15, title: "Write it!", img: "270F", rule: "Now you write. Write the whole answer and check your spelling! [[Ahora escribes tú. Escribe la respuesta entera y revisa la ortografía.]]" },
    { at: 18, title: "Speaking", img: "1F4AC",
      rule: "Role play in a shop. Sergi is the shop assistant. [[Juego de rol en una tienda. Sergi es el dependiente.]]",
      examples: [
        "Can I help you?",
        "What size do you take?",
        "Have you got it in black?",
        "Can I try it on?",
        "How much is it?",
        "What are you wearing today?"
      ],
      careful: [ "Useful: I'm looking for… · It looks great / too small / too big · I'll take it." ]
    }
  ],
  ex: [
    { k: 0, topic: "Use of English · Shops and clothes", type: "choice", title: "Where can you buy these things? Choose the correct shop.", help: "[[¿Dónde puedes comprar estas cosas? Elige la tienda correcta.]]", items: [
      { img: "1F4DA", q: "You buy books at the ___.", o: ["bookshop", "chemist's", "sports shop"], a: 0 },
      { img: "1F48A", q: "You buy medicine at the ___.", o: ["newsagent's", "chemist's", "supermarket"], a: 1 },
      { img: "1F4F0", q: "You buy a magazine at the ___.", o: ["newsagent's", "bookshop", "department store"], a: 0 },
      { img: "1F3C0", q: "You buy a basketball at the ___.", o: ["chemist's", "supermarket", "sports shop"], a: 2 },
      { img: "1F34E", q: "You buy apples at the ___.", o: ["supermarket", "newsagent's", "bookshop"], a: 0 }
    ]},
    { k: "w0", topic: "Use of English · Shops", type: "write", title: "Now write the words.", help: "[[Ahora escribe las palabras.]] The letters help you.", items: [
      { img: "1F4DA", q: "I buy my books at the ___.", a: ["bookshop"], h: "b _ _ _ _ _ _ _" },
      { img: "1F48A", q: "Medicine? Go to the ___.", a: ["chemist's"], h: "c _ _ _ _ _ _ ' _" },
      { img: "1F4F0", q: "I buy a newspaper at the ___.", a: ["newsagent's"], h: "n _ _ _ _ _ _ _ _ ' _" },
      { img: "1F3C0", q: "They sell footballs at the ___.", a: ["sports shop"], h: "s _ _ _ _ _   _ _ _ _" },
      { img: "1F6D2", q: "We buy food at the ___.", a: ["supermarket"], h: "s _ _ _ _ _ _ _ _ _ _" },
    ] },
    { k: 1, topic: "Use of English · Clothes", type: "choice", title: "Look at the picture. Choose the correct word.", help: "[[Mira el dibujo. Elige la palabra correcta.]]", items: [
      { img: "1F456", q: "They're ___.", o: ["jeans", "boots", "trainers"], a: 0 },
      { img: "1F9E3", q: "It's a ___.", o: ["cap", "scarf", "dress"], a: 1 },
      { img: "1F45F", q: "They're ___.", o: ["boots", "trainers", "jeans"], a: 1 },
      { img: "1F457", q: "It's a ___.", o: ["dress", "jacket", "T-shirt"], a: 0 },
      { img: "1F9E5", q: "It's a ___.", o: ["scarf", "cap", "jacket"], a: 2 }
    ]},
    { k: "w1", topic: "Use of English · Clothes", type: "write", title: "Now write the words.", help: "[[Ahora escribe las palabras.]] The letters help you.", items: [
      { img: "1F456", q: "I'm wearing ___.", a: ["jeans"], h: "j _ _ _ _" },
      { img: "1F9E3", q: "It's cold. Wear a ___!", a: ["scarf"], h: "s _ _ _ _" },
      { img: "1F45F", q: "My ___ are new.", a: ["trainers"], h: "t _ _ _ _ _ _ _" },
      { img: "1F457", q: "She's wearing a red ___.", a: ["dress"], h: "d _ _ _ _" },
      { img: "1F9E5", q: "Put on your ___.", a: ["jacket"], h: "j _ _ _ _ _" },
    ] },
    { k: 2, topic: "Use of English · Present continuous", type: "choice", title: "Choose the correct words.", help: "[[Elige las palabras correctas.]]", items: [
      { q: "Look! Tom ___ a red jumper.", o: ["is wearing", "are wearing", "wearing"], a: 0 },
      { q: "We ___ a film at the moment.", o: ["is watching", "are watching", "am watching"], a: 1 },
      { q: "I ___ my homework now.", o: ["am doing", "is doing", "are doing"], a: 0 },
      { q: "She ___ listening. She's on her phone.", o: ["isn't", "aren't", "not"], a: 0 },
      { q: "___ they playing football?", o: ["Is", "Are", "Am"], a: 1 }
    ]},
    { k: "w2", topic: "Use of English · Present continuous", type: "write", title: "Now write am, is or are.", help: "[[Ahora escribe am, is o are.]]", words: ["am", "is", "are"], items: [
      { q: "I ___ reading a comic.", a: ["am"] },
      { q: "My parents ___ cooking.", a: ["are"] },
      { q: "Look! It ___ snowing!", a: ["is"] },
      { q: "___ you listening?", a: ["Are"] },
      { q: "We ___ watching a film.", a: ["are"] },
    ] },
    { k: 3, topic: "Use of English · Present continuous", type: "write", title: "Write the -ing form of the verb.", help: "[[Escribe la forma -ing del verbo.]] Example: play → playing", items: [
      { q: "run → ___", a: ["running"] },
      { q: "make → ___", a: ["making"] },
      { q: "swim → ___", a: ["swimming"] },
      { q: "read → ___", a: ["reading"] },
      { q: "write → ___", a: ["writing"] }
    ]},
    { k: 4, topic: "Use of English · Simple or continuous?", type: "choice", title: "Choose the correct words.", help: "[[Elige las palabras correctas.]]", items: [
      { q: "I usually ___ jeans to school.", o: ["wear", "am wearing"], a: 0 },
      { q: "Today I ___ a dress because it's a party.", o: ["wear", "am wearing"], a: 1 },
      { q: "Listen! Somebody ___ the piano.", o: ["plays", "is playing"], a: 1 },
      { q: "My dad ___ the shopping every Friday.", o: ["does", "is doing"], a: 0 },
      { q: "I ___ the answer.", o: ["know", "am knowing"], a: 0 },
      { q: "Mmm, this cake ___ great!", o: ["tastes", "is tasting"], a: 0 }
    ]},
    { k: "w4", topic: "Use of English · Simple or continuous?", type: "write", title: "Now write the verb. Use the present simple or the present continuous.", help: "[[Ahora escribe el verbo. Usa el presente simple o el presente continuo.]] usually, every day → simple · now, Look!, Listen! → continuous", items: [
      { q: "I usually ___ to school. (walk)", a: ["walk"] },
      { q: "Look! The dog ___ the ball. (catch)", a: ["is catching","'s catching"] },
      { q: "We ___ pizza every Friday. (have)", a: ["have"] },
      { q: "Shh! The baby ___. (sleep)", a: ["is sleeping","'s sleeping"] },
      { q: "My sister ___ a uniform at school every day. (wear)", a: ["wears"] },
    ] },
    { k: 5, topic: "Use of English · In a shop", type: "match", title: "Match the questions and the answers.", help: "[[Une las preguntas con las respuestas.]]", pairs: [
      ["Can I help you?", "Yes, I'm looking for a cap."],
      ["What size do you take?", "Small, please."],
      ["Can I try it on?", "Of course."],
      ["How much is it?", "It's twelve euros."],
      ["Have you got it in red?", "No, sorry. Only in blue."]
    ]},
    { k: 6, topic: "Reading", type: "choice", title: "Read the text. Are the sentences true or false?", help: "[[Lee el texto. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "Sofia is at the market with her mum.", o: ["True", "False"], a: 1 },
      { q: "Her grandma buys fruit there every Saturday.", o: ["True", "False"], a: 0 },
      { q: "The green T-shirt is three euros.", o: ["True", "False"], a: 0 },
      { q: "A woman is playing the guitar.", o: ["True", "False"], a: 1 },
      { q: "Sofia usually spends her money on clothes.", o: ["True", "False"], a: 1 }
    ]},
    { k: 7, topic: "Reading", type: "choice", title: "Read the text again. Choose the correct answer.", help: "[[Vuelve a leer el texto. Elige la respuesta correcta.]]", items: [
      { q: "What is Sofia doing right now?", o: ["Writing on her phone", "Eating fruit", "Dancing"], a: 0 },
      { q: "What is she looking for today?", o: ["Books", "A T-shirt", "Vegetables"], a: 1 },
      { q: "What are the children doing?", o: ["Singing", "Buying clothes", "Dancing"], a: 2 }
    ]},
    { k: 8, topic: "Listening", type: "choice", title: "Listen. Choose the correct answer.", help: "[[Escucha. Elige la respuesta correcta.]]", items: [
      { q: "What is the boy looking for?", o: ["A jacket", "A T-shirt", "Trainers"], a: 0 },
      { q: "What size does he take?", o: ["Small", "Medium", "Large"], a: 1 },
      { q: "What colour does he want?", o: ["Black", "Red", "Blue"], a: 2 },
      { q: "How much is it?", o: ["£25", "£35", "£45"], a: 1 }
    ]},
    { k: 9, topic: "Listening", type: "order", title: "Listen again. Put the sentences in order.", help: "[[Vuelve a escuchar. Ordena las frases.]]", items: [
      { list: ["Can I help you?", "I'm looking for a jacket.", "What size do you take?", "Can I try it on?", "How much is it?", "I'll take it."] }
    ]},
    { k: 10, topic: "Writing", type: "write", title: "Write a message to a friend. Where are you? What are you doing?", help: "[[Escribe un mensaje a un amigo. ¿Dónde estás? ¿Qué estás haciendo?]] Use the present continuous.", items: [
      { img: "1F4CD", q: "I'm at ___", free: true },
      { img: "1F465", q: "I'm with ___", free: true },
      { img: "1F440", q: "Right now I'm ___", free: true },
      { img: "1F455", q: "Today I'm wearing ___", free: true }
    ]},
    { k: 11, topic: "Write it! · Clothes", type: "write", title: "Look at the picture. Write the word.", help: "[[Mira el dibujo. Escribe la palabra.]] The letters help you.", items: [
      { img: "1F455", q: "It's a ___.", a: ["T-shirt"], h: "T - _ _ _ _ _" },
      { img: "1F97E", q: "They're ___.", a: ["boots"], h: "b _ _ _ _" },
      { img: "1F9E2", q: "It's a ___.", a: ["cap"], h: "c _ _" },
      { img: "1F9E6", q: "They're ___.", a: ["socks"], h: "s _ _ _ _" },
      { img: "1F45C", q: "It's a ___.", a: ["bag"], h: "b _ _" },
    ] },
    { k: 12, topic: "Write it! · Present continuous", type: "write", title: "Write the verb in the present continuous.", help: "[[Escribe el verbo en presente continuo.]] am / is / are + -ing", items: [
      { q: "Look! Anna ___ a new dress. (wear)", a: ["is wearing","'s wearing"] },
      { q: "I ___ for my trainers. (look)", a: ["am looking"] },
      { q: "They ___ outside the shop. (wait)", a: ["are waiting"] },
      { q: "We ___ to music. (listen)", a: ["are listening"] },
      { q: "Dad ___ a cake for my birthday. (make)", a: ["is making","'s making"] },
    ] },
    { k: 13, topic: "Write it! · Present continuous", type: "write", title: "Make the sentences negative. Write the whole sentence.", help: "[[Haz las frases negativas. Escribe la frase entera.]] isn't / aren't / I'm not", items: [
      { q: "I'm wearing a jacket. → ___", a: ["I'm not wearing a jacket."] },
      { q: "She's buying a scarf. → ___", a: ["She isn't buying a scarf.","She's not buying a scarf."] },
      { q: "They're playing football. → ___", a: ["They aren't playing football."] },
      { q: "We're shopping today. → ___", a: ["We aren't shopping today."] },
      { q: "He's sleeping. → ___", a: ["He isn't sleeping.","He's not sleeping."] },
    ] },
  ]
},
// ───────────────────────────── UNIT 3 ─────────────────────────────
{
  id: "u3", title: "Unit 3 · Food and drink",
  theory: [
    { at: 0, title: "Words: food and drink", img: "1F37D",
      cards: [
        { img: "1F35E", en: "bread", es: "pan" }, { img: "1F9C0", en: "cheese", es: "queso" },
        { img: "1F95A", en: "eggs", es: "huevos" }, { img: "1F357", en: "chicken", es: "pollo" },
        { img: "1F41F", en: "fish", es: "pescado" }, { img: "1F35D", en: "pasta", es: "pasta" },
        { img: "1F955", en: "carrots", es: "zanahorias" }, { img: "1F344", en: "mushrooms", es: "champiñones" },
        { img: "1F353", en: "strawberries", es: "fresas" }, { img: "1F370", en: "cake", es: "pastel" },
        { img: "1F95B", en: "milk", es: "leche" }, { img: "1F9C3", en: "fruit juice", es: "zumo" }
      ],
      cards2title: "How is it?",
      cards2: [
        { img: "1F60B", en: "delicious", es: "delicioso" }, { img: "1F36C", en: "sweet", es: "dulce" },
        { img: "1F9C2", en: "salty", es: "salado" }, { img: "1F336", en: "spicy", es: "picante" },
        { img: "1F922", en: "disgusting", es: "asqueroso" }
      ]
    },
    { at: 4, title: "Countable or uncountable? a / some / any", img: "1F34E",
      table: { head: ["", "Countable (you can count)", "Uncountable (you can't count)"], rows: [
        ["Examples", "an apple, two apples, a carrot, eggs", "bread, cheese, milk, water, rice, money"],
        ["✓", "There's **an** apple. There are **some** eggs.", "There's **some** milk."],
        ["✗", "There aren't **any** eggs.", "There isn't **any** milk."],
        ["?", "Are there **any** eggs?", "Is there **any** milk?"]
      ]},
      careful: [ "**a** + consonant (a carrot), **an** + vowel sound (an egg, an apple).", "Offers use **some**: Would you like **some** juice?" ]
    },
    { at: 8, title: "How much? How many? Too much / not enough", img: "2753",
      table: { head: ["Countable", "Uncountable"], rows: [
        ["How **many** apples?", "How **much** water?"],
        ["**a lot of** apples", "**a lot of** water"],
        ["**too many** apples (more than you want)", "**too much** salt (more than you want)"],
        ["**not enough** apples (less than you need)", "**not enough** water (less than you need)"]
      ]},
      examples: [ "There's **too much** sugar in my tea!", "There are**n't enough** chairs for everyone." ]
    },
    { at: 11, title: "Reading: My brother the chef", voice: "teen_girl", img: "1F4D6", reading: true,
      text: [
        { img: "1F466", p: "My big brother Dani is sixteen and he loves cooking. Every Sunday he makes lunch for the family." },
        { img: "1F35D", p: "Last Sunday he made pasta with tomato sauce. But there was too much salt in it! Dad drank a lot of water." },
        { img: "1F957", p: "Dani always makes a salad too. He puts lots of carrots and peppers in it, but there aren't any onions. Mum doesn't like onions." },
        { img: "1F370", p: "His chocolate cake is my favourite. It's really sweet and delicious. There's never enough cake for everyone!" },
        { img: "1F60A", p: "Mum says Dani is a good cook. I think he's a good cook… when he remembers how much salt to use!" }
      ]
    },
    { at: 13, title: "Listening: At the café", img: "1F3A7", listen: true, cast: { "Waiter": "bm_george", "Girl": "bf_lily:kid", "Boy": "bm_fable:kid" },
      text: [
        { p: "Waiter: Hello. What would you like?" },
        { p: "Girl: Can I have the tomato soup, please?" },
        { p: "Waiter: Of course. And to drink?" },
        { p: "Girl: An orange juice, please." },
        { p: "Waiter: And for you?" },
        { p: "Boy: I'd like a cheese and mushroom omelette, please. And some water." },
        { p: "Waiter: Would you like a dessert?" },
        { p: "Boy: Yes, please. Strawberries and ice cream. Oh, sorry! I don't want any ice cream. Just strawberries." },
        { p: "Girl: And can we have the bill, please?" }
      ]
    },
    { at: 15, title: "Writing: My favourite meal", voice: "teen_girl", img: "1F4DD", reading: true,
      rule: "Read the model. Then write about your favourite meal. [[Lee el modelo. Luego escribe sobre tu comida favorita.]]",
      text: [
        { img: "1F355", p: "My favourite meal is pizza. I like it with cheese, mushrooms and a lot of tomato. I don't like it spicy. We usually have pizza on Friday evenings. It's delicious!" }
      ]
    },
    { at: 16, title: "Write it!", img: "270F", rule: "Now you write. Write the whole answer and check your spelling! [[Ahora escribes tú. Escribe la respuesta entera y revisa la ortografía.]]" },
    { at: 19, title: "Speaking", img: "1F4AC",
      rule: "Order a meal. Sergi is the waiter. Then answer the questions. [[Pide una comida. Sergi es el camarero. Luego responde a las preguntas.]]",
      examples: [ "What would you like?", "Would you like a dessert?", "What do you usually have for breakfast?", "What food do you hate?", "Is there any food you can cook?" ],
      careful: [ "Useful: I'd like…, please · Can I have…? · Can we have the bill, please? · I'm really sorry! — Don't worry." ]
    }
  ],
  ex: [
    { k: 0, topic: "Use of English · Food", type: "choice", title: "Look at the picture. Choose the correct word.", help: "[[Mira el dibujo. Elige la palabra correcta.]]", items: [
      { img: "1F955", q: "They're ___.", o: ["carrots", "mushrooms", "eggs"], a: 0 },
      { img: "1F9C0", q: "It's ___.", o: ["bread", "cheese", "cake"], a: 1 },
      { img: "1F353", q: "They're ___.", o: ["tomatoes", "carrots", "strawberries"], a: 2 },
      { img: "1F357", q: "It's ___.", o: ["chicken", "fish", "pasta"], a: 0 },
      { img: "1F344", q: "They're ___.", o: ["eggs", "mushrooms", "peppers"], a: 1 }
    ]},
    { k: "w0", topic: "Use of English · Food", type: "write", title: "Now write the words.", help: "[[Ahora escribe las palabras.]] The letters help you.", items: [
      { img: "1F95A", q: "They're ___.", a: ["eggs"], h: "e _ _ _" },
      { img: "1F345", q: "They're ___.", a: ["tomatoes"], h: "t _ _ _ _ _ _ _" },
      { img: "1F41F", q: "It's ___.", a: ["fish"], h: "f _ _ _" },
      { img: "1F35D", q: "It's ___.", a: ["pasta"], h: "p _ _ _ _" },
      { img: "1F370", q: "It's ___.", a: ["cake"], h: "c _ _ _" },
    ] },
    { k: 1, topic: "Use of English · How is it?", type: "choice", title: "Choose the correct word.", help: "[[Elige la palabra correcta.]]", items: [
      { img: "1F36C", q: "Sugar is ___.", o: ["salty", "sweet", "spicy"], a: 1 },
      { img: "1F336", q: "This chilli is very ___!", o: ["spicy", "sweet", "fresh"], a: 0 },
      { img: "1F9C2", q: "Crisps are ___.", o: ["sweet", "salty", "disgusting"], a: 1 },
      { img: "1F60B", q: "Mmm! This cake is ___!", o: ["disgusting", "horrible", "delicious"], a: 2 }
    ]},
    { k: "w1", topic: "Use of English · How is it?", type: "write", title: "Now write the correct word.", help: "[[Ahora escribe la palabra correcta.]]", words: ["sweet", "salty", "spicy", "delicious", "disgusting"], items: [
      { q: "Chocolate is ___.", a: ["sweet"] },
      { q: "This soup is very ___. Too much salt!", a: ["salty"] },
      { q: "Mexican food is often ___.", a: ["spicy"] },
      { q: "Yuck! This milk is old. It's ___!", a: ["disgusting"] },
      { q: "Mmm! Your pizza is ___!", a: ["delicious"] },
    ] },
    { k: 2, topic: "Use of English · a / an / some / any", type: "choice", title: "Choose the correct word.", help: "[[Elige la palabra correcta.]]", items: [
      { q: "I'd like ___ apple, please.", o: ["a", "an", "some"], a: 1 },
      { q: "There's ___ milk in the fridge.", o: ["some", "any", "a"], a: 0 },
      { q: "Are there ___ eggs?", o: ["some", "any", "an"], a: 1 },
      { q: "We haven't got ___ bread.", o: ["some", "a", "any"], a: 2 },
      { q: "Would you like ___ juice?", o: ["any", "some", "an"], a: 1 },
      { q: "I want ___ sandwich.", o: ["a", "an", "any"], a: 0 }
    ]},
    { k: "w2", topic: "Use of English · a / an / some / any", type: "write", title: "Now write a, an, some or any.", help: "[[Ahora escribe a, an, some o any.]]", words: ["a", "an", "some", "any"], items: [
      { q: "There's ___ apple on the table.", a: ["an"] },
      { q: "Have you got ___ sweets?", a: ["any"] },
      { q: "I want ___ milk, please.", a: ["some"] },
      { q: "There isn't ___ juice.", a: ["any"] },
      { q: "She's got ___ new bike.", a: ["a"] },
    ] },
    { k: 3, topic: "Use of English · Countable or uncountable?", type: "choice", title: "Can you count it? Choose countable or uncountable.", help: "[[¿Lo puedes contar? Elige contable o incontable.]]", items: [
      { img: "1F95A", q: "egg", o: ["countable", "uncountable"], a: 0 },
      { img: "1F4A7", q: "water", o: ["countable", "uncountable"], a: 1 },
      { img: "1F955", q: "carrot", o: ["countable", "uncountable"], a: 0 },
      { img: "1F35A", q: "rice", o: ["countable", "uncountable"], a: 1 },
      { img: "1F95B", q: "milk", o: ["countable", "uncountable"], a: 1 }
    ]},
    { k: "w3", topic: "Use of English · Countable or uncountable?", type: "write", title: "Now write a, an or some.", help: "[[Ahora escribe a, an o some.]] Countable → a / an · Uncountable → some", words: ["a", "an", "some"], items: [
      { q: "___ water", a: ["some"] },
      { q: "___ apple", a: ["an"] },
      { q: "___ banana", a: ["a"] },
      { q: "___ rice", a: ["some"] },
      { q: "___ carrot", a: ["a"] },
    ] },
    { k: 4, topic: "Use of English · much / many / too / enough", type: "choice", title: "Choose the correct word.", help: "[[Elige la palabra correcta.]]", items: [
      { q: "How ___ apples do you want?", o: ["much", "many"], a: 1 },
      { q: "How ___ sugar is there?", o: ["much", "many"], a: 0 },
      { q: "There's too ___ salt in this soup!", o: ["much", "many"], a: 0 },
      { q: "There are too ___ people here.", o: ["much", "many"], a: 1 },
      { q: "There isn't ___ cake for everyone.", o: ["too", "enough"], a: 1 }
    ]},
    { k: "w4", topic: "Use of English · much / many / too / enough", type: "write", title: "Now write much or many.", help: "[[Ahora escribe much o many.]] Countable → many · Uncountable → much", words: ["much", "many"], items: [
      { q: "How ___ eggs do we need?", a: ["many"] },
      { q: "How ___ milk is there?", a: ["much"] },
      { q: "There are too ___ cars.", a: ["many"] },
      { q: "I've got too ___ homework!", a: ["much"] },
      { q: "How ___ brothers have you got?", a: ["many"] },
    ] },
    { k: 5, topic: "Use of English · Sentences", type: "order", title: "Put the words in order to make a sentence.", help: "[[Ordena las palabras para formar una frase.]]", items: [
      { w: "Is there any milk in the fridge?" },
      { w: "I'd like some orange juice, please" },
      { w: "There are too many onions" },
      { w: "How much water do you drink?" }
    ]},
    { k: 6, topic: "Reading", type: "choice", title: "Read the text. Are the sentences true or false?", help: "[[Lee el texto. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "Dani makes lunch every Saturday.", o: ["True", "False"], a: 1 },
      { q: "There was too much salt in the pasta.", o: ["True", "False"], a: 0 },
      { q: "There are a lot of onions in his salad.", o: ["True", "False"], a: 1 },
      { q: "His chocolate cake is very sweet.", o: ["True", "False"], a: 0 },
      { q: "There's always a lot of cake for everyone.", o: ["True", "False"], a: 1 }
    ]},
    { k: 7, topic: "Reading", type: "choice", title: "Read the text again. Choose the correct answer.", help: "[[Vuelve a leer el texto. Elige la respuesta correcta.]]", items: [
      { q: "How old is Dani?", o: ["Twelve", "Sixteen", "Sixty"], a: 1 },
      { q: "What did Dad do after the pasta?", o: ["He drank a lot of water", "He made a salad", "He ate the cake"], a: 0 },
      { q: "Why aren't there any onions in the salad?", o: ["Dani hates them", "Mum doesn't like them", "There aren't any in the shop"], a: 1 }
    ]},
    { k: 8, topic: "Listening", type: "choice", title: "Listen. Choose the correct answer.", help: "[[Escucha. Elige la respuesta correcta.]]", items: [
      { q: "What soup does the girl want?", o: ["Mushroom soup", "Tomato soup", "Chicken soup"], a: 1 },
      { q: "What does she drink?", o: ["Water", "Milk", "Orange juice"], a: 2 },
      { q: "What does the boy eat?", o: ["An omelette", "A sandwich", "Pasta"], a: 0 },
      { q: "What does he have for dessert?", o: ["Ice cream", "Strawberries", "Strawberries and ice cream"], a: 1 }
    ]},
    { k: 9, topic: "Listening", type: "match", title: "Listen again. Match the questions and the answers.", help: "[[Vuelve a escuchar. Une las preguntas con las respuestas.]]", pairs: [
      ["What would you like?", "Can I have the tomato soup, please?"],
      ["And to drink?", "An orange juice, please."],
      ["Would you like a dessert?", "Yes, please. Strawberries."]
    ]},
    { k: 10, topic: "Writing", type: "write", title: "Write about your favourite meal.", help: "[[Escribe sobre tu comida favorita.]] Use: I like… · There's / There are… · It's delicious!", items: [
      { img: "1F37D", q: "My favourite meal is ___", free: true },
      { img: "1F35D", q: "There is / There are ___ in it.", free: true },
      { img: "1F4C5", q: "We usually have it on ___", free: true },
      { img: "1F60B", q: "It's ___", free: true }
    ]},
    { k: 11, topic: "Write it! · Food", type: "write", title: "Look at the picture. Write the word.", help: "[[Mira el dibujo. Escribe la palabra.]] The letters help you.", items: [
      { img: "1F34C", q: "They're ___.", a: ["bananas"], h: "b _ _ _ _ _ _" },
      { img: "1F35E", q: "It's ___.", a: ["bread"], h: "b _ _ _ _" },
      { img: "1F34A", q: "They're ___.", a: ["oranges"], h: "o _ _ _ _ _ _" },
      { img: "1F954", q: "They're ___.", a: ["potatoes"], h: "p _ _ _ _ _ _ _" },
      { img: "1F36F", q: "It's ___.", a: ["honey"], h: "h _ _ _ _" },
    ] },
    { k: 12, topic: "Write it! · a / an / some / any", type: "write", title: "Write a, an, some or any.", help: "[[Escribe a, an, some o any.]]", words: ["a", "an", "some", "any"], items: [
      { q: "I've got ___ orange in my bag.", a: ["an"] },
      { q: "Is there ___ cheese?", a: ["any"] },
      { q: "Can I have ___ water, please?", a: ["some"] },
      { q: "There aren't ___ bananas.", a: ["any"] },
      { q: "She's eating ___ sandwich.", a: ["a"] },
    ] },
    { k: 13, topic: "Write it! · some / any", type: "write", title: "Make the sentences negative. Use any.", help: "[[Haz las frases negativas. Usa any.]]", items: [
      { q: "There is some bread. → ___", a: ["There isn't any bread."] },
      { q: "There are some apples. → ___", a: ["There aren't any apples."] },
      { q: "I've got some sweets. → ___", a: ["I haven't got any sweets."] },
      { q: "We've got some juice. → ___", a: ["We haven't got any juice."] },
      { q: "There is some cheese on my pizza. → ___", a: ["There isn't any cheese on my pizza."] },
    ] },
  ]
},
// ───────────────────────────── UNIT 4 ─────────────────────────────
{
  id: "u4", title: "Unit 4 · Family and feelings",
  theory: [
    { at: 0, title: "Words: family and feelings", img: "1F46A",
      cards: [
        { img: "1F475", en: "grandma", es: "abuela" }, { img: "1F474", en: "grandpa", es: "abuelo" },
        { img: "1F469", en: "aunt", es: "tía" }, { img: "1F468", en: "uncle", es: "tío" },
        { img: "1F9D2", en: "cousin", es: "primo / prima" }, { img: "1F466", en: "son", es: "hijo" },
        { img: "1F467", en: "daughter", es: "hija" }, { img: "1F48D", en: "husband / wife", es: "marido / mujer" }
      ],
      cards2title: "Feelings",
      cards2: [
        { img: "1F620", en: "angry", es: "enfadado" }, { img: "1F61F", en: "worried", es: "preocupado" },
        { img: "1F628", en: "scared", es: "asustado" }, { img: "1F62E", en: "surprised", es: "sorprendido" },
        { img: "1F615", en: "confused", es: "confundido" }, { img: "1F60C", en: "relieved", es: "aliviado" },
        { img: "1F60A", en: "proud", es: "orgulloso" }, { img: "1F622", en: "upset", es: "disgustado" }
      ]
    },
    { at: 4, title: "my / mine · whose · 's", img: "1F511",
      table: { head: ["Possessive adjective (+ noun)", "Possessive pronoun (no noun)"], rows: [
        ["It's **my** book.", "It's **mine**."], ["It's **your** book.", "It's **yours**."],
        ["It's **his** book.", "It's **his**."], ["It's **her** book.", "It's **hers**."],
        ["It's **our** book.", "It's **ours**."], ["It's **their** book.", "It's **theirs**."]
      ]},
      examples: [ "**Whose** bike is this? — It's **Tom's**.", "That's my **parents'** car. (two parents → s')" ],
      careful: [ "**Whose** (de quién) is not **Who's** (= who is)." ]
    },
    { at: 8, title: "was / were", img: "23EA",
      rule: "**was / were** = the past of **am / is / are**. [[was / were es el pasado de am / is / are.]]",
      table: { head: ["", "✓", "✗", "?"], rows: [
        ["I / he / she / it", "I **was** at home.", "I **wasn't** at home.", "**Was** he at home?"],
        ["you / we / they", "They **were** tired.", "They **weren't** tired.", "**Were** they tired?"]
      ]},
      examples: [ "Were you at school yesterday? — **Yes, I was.** / **No, I wasn't.**" ]
    },
    { at: 11, title: "Reading: The day Grandpa got lost", voice: "teen_boy", img: "1F4D6", reading: true,
      text: [
        { img: "1F474", p: "Last summer, my grandpa Luis was with us on holiday in the mountains. One afternoon he wasn't in the house." },
        { img: "1F61F", p: "Mum was very worried. My cousins and I were scared too. It was six o'clock and it was very cold." },
        { img: "1F4F1", p: "My uncle called Grandpa's phone, but it was in his bedroom! So we went out to look for him." },
        { img: "1F3DE", p: "We were near the lake when my cousin Marta shouted: 'There he is!' Grandpa was on a bench. He was fine, but he was very tired." },
        { img: "1F60C", p: "We were all so relieved. Grandpa laughed and said: 'I wasn't lost! I was watching the birds!'" }
      ]
    },
    { at: 13, title: "Listening: Can I borrow it?", img: "1F3A7", listen: true, cast: { "Lucy": "bf_lily:kid", "Mum": "bf_emma", "Dad": "bm_george" },
      text: [
        { p: "Lucy: Mum, can I go to Sara's house this afternoon?" },
        { p: "Mum: Is your homework finished?" },
        { p: "Lucy: Yes, it is. I did it after lunch." },
        { p: "Mum: OK then. You can go, but be home at seven." },
        { p: "Lucy: Thanks! Oh, and Dad, can I borrow your bike?" },
        { p: "Dad: My bike? No, you can't. It's too big for you. Take your brother's bike. He isn't using it." },
        { p: "Lucy: Alex's bike? Whose helmet can I use?" },
        { p: "Dad: Use mine. It's in the garage." }
      ]
    },
    { at: 15, title: "Writing: An invitation", voice: "teen_boy", img: "1F4DD", reading: true,
      rule: "Read Tina's invitation. Then write your own. Say what, when and where. [[Lee la invitación de Tina. Luego escribe la tuya. Di qué, cuándo y dónde.]]",
      text: [
        { img: "1F389", p: "Hi Liam! Would you like to come to my party? It's on Saturday at five o'clock at my house, 12 Park Street. It's my cousin's birthday. Please bring some music! Hope you can come. Tina" }
      ]
    },
    { at: 16, title: "Write it!", img: "270F", rule: "Now you write. Write the whole answer and check your spelling! [[Ahora escribes tú. Escribe la respuesta entera y revisa la ortografía.]]" },
    { at: 19, title: "Speaking", img: "1F4AC",
      rule: "Talk about family. Ask for permission. [[Habla de la familia. Pide permiso.]]",
      examples: [ "Have you got any cousins?", "Who is your favourite person in your family?", "Where were you yesterday at six o'clock?", "Were you happy or tired yesterday? Why?", "Can I borrow your pen?" ],
      careful: [ "Useful: Can I…? — Of course you can. / No, you can't. · I was… because…" ]
    }
  ],
  ex: [
    { k: 0, topic: "Use of English · Family", type: "choice", title: "Choose the correct word.", help: "[[Elige la palabra correcta.]]", items: [
      { q: "My mum's mother is my ___.", o: ["aunt", "grandma", "cousin"], a: 1 },
      { q: "My dad's brother is my ___.", o: ["uncle", "grandpa", "son"], a: 0 },
      { q: "My uncle's daughter is my ___.", o: ["sister", "aunt", "cousin"], a: 2 },
      { q: "My parents have got two children: me and my sister. My sister is their ___.", o: ["daughter", "son", "wife"], a: 0 },
      { q: "My mum is my dad's ___.", o: ["husband", "wife", "aunt"], a: 1 }
    ]},
    { k: "w0", topic: "Use of English · Family", type: "write", title: "Now write the correct word.", help: "[[Ahora escribe la palabra correcta.]]", words: ["grandpa", "aunt", "cousin", "son", "husband"], items: [
      { q: "My mum's father is my ___.", a: ["grandpa"] },
      { q: "My dad's sister is my ___.", a: ["aunt"] },
      { q: "My aunt's son is my ___.", a: ["cousin"] },
      { q: "My parents have got a boy. He is their ___.", a: ["son"] },
      { q: "My dad is my mum's ___.", a: ["husband"] },
    ] },
    { k: 1, topic: "Use of English · Feelings", type: "choice", title: "Look at the picture. Choose the correct word.", help: "[[Mira el dibujo. Elige la palabra correcta.]]", items: [
      { img: "1F628", q: "There's a big spider! I'm ___.", o: ["scared", "proud", "relieved"], a: 0 },
      { img: "1F620", q: "My brother broke my phone. I'm ___!", o: ["angry", "surprised", "relieved"], a: 0 },
      { img: "1F615", q: "I don't understand the homework. I'm ___.", o: ["proud", "confused", "angry"], a: 1 },
      { img: "1F60A", q: "My sister won the race. We're very ___ of her.", o: ["worried", "proud", "scared"], a: 1 },
      { img: "1F62E", q: "A party for me? I'm so ___!", o: ["surprised", "upset", "worried"], a: 0 }
    ]},
    { k: "w1", topic: "Use of English · Feelings", type: "write", title: "Now write the words.", help: "[[Ahora escribe las palabras.]] The letters help you.", items: [
      { img: "1F628", q: "I don't like the dark. I'm ___.", a: ["scared"], h: "s _ _ _ _ _" },
      { img: "1F620", q: "Somebody ate my cake! I'm ___!", a: ["angry"], h: "a _ _ _ _" },
      { img: "1F615", q: "Where am I? I'm ___.", a: ["confused"], h: "c _ _ _ _ _ _ _" },
      { img: "1F60A", q: "I got 10 in my test. I'm ___.", a: ["proud"], h: "p _ _ _ _" },
      { img: "1F62E", q: "Wow! A present for me? I'm ___!", a: ["surprised"], h: "s _ _ _ _ _ _ _ _" },
    ] },
    { k: 2, topic: "Use of English · my / mine", type: "choice", title: "Choose the correct word.", help: "[[Elige la palabra correcta.]]", items: [
      { q: "This is ___ bag.", o: ["my", "mine"], a: 0 },
      { q: "That pen isn't ___. It's Sara's.", o: ["my", "mine"], a: 1 },
      { q: "Is this ___ phone, Tom?", o: ["your", "yours"], a: 0 },
      { q: "The red bike is ___. It's her bike.", o: ["her", "hers"], a: 1 },
      { q: "Their house is big. ___ is small.", o: ["Our", "Ours"], a: 1 }
    ]},
    { k: "w2", topic: "Use of English · my / mine", type: "write", title: "Now write the correct word.", help: "[[Ahora escribe la palabra correcta.]]", words: ["my", "mine", "your", "yours", "hers"], items: [
      { q: "Is this pen ___? — No, it isn't mine.", a: ["yours"] },
      { q: "This is ___ room.", a: ["my"] },
      { q: "That bike is ___. It's Ana's.", a: ["hers"] },
      { q: "___ dog is very big, Tom!", a: ["Your"] },
      { q: "This book is ___. Give it to me!", a: ["mine"] },
    ] },
    { k: 3, topic: "Use of English · whose · 's", type: "choice", title: "Choose the correct word.", help: "[[Elige la palabra correcta.]]", items: [
      { q: "___ jacket is this?", o: ["Who's", "Whose"], a: 1 },
      { q: "It's ___ jacket.", o: ["Tom's", "Toms"], a: 0 },
      { q: "That's my ___ car. (two parents)", o: ["parent's", "parents'"], a: 1 },
      { q: "___ your teacher?", o: ["Who's", "Whose"], a: 0 }
    ]},
    { k: "w3", topic: "Use of English · whose · 's", type: "write", title: "Now write the correct word.", help: "[[Ahora escribe la palabra correcta.]] Whose? · Who's? · Anna's", items: [
      { q: "___ shoes are these?", a: ["Whose"] },
      { q: "They're ___ shoes. (Anna)", a: ["Anna's"] },
      { q: "___ that boy? — He's my cousin.", a: ["Who's"] },
      { q: "This is my ___ room. (sister)", a: ["sister's"] },
      { q: "___ is this phone? — It's mine.", a: ["Whose"] },
    ] },
    { k: 4, topic: "Use of English · was / were", type: "choice", title: "Choose the correct word.", help: "[[Elige la palabra correcta.]]", items: [
      { q: "I ___ at home yesterday.", o: ["was", "were"], a: 0 },
      { q: "We ___ very tired after the match.", o: ["was", "were"], a: 1 },
      { q: "The film ___ boring.", o: ["wasn't", "weren't"], a: 0 },
      { q: "___ you at school on Monday?", o: ["Was", "Were"], a: 1 },
      { q: "My cousins ___ at the party.", o: ["wasn't", "weren't"], a: 1 },
      { q: "Was Grandma happy? — Yes, she ___.", o: ["was", "were"], a: 0 }
    ]},
    { k: "w4", topic: "Use of English · was / were", type: "write", title: "Now write was or were.", help: "[[Ahora escribe was o were.]]", words: ["was", "were"], items: [
      { q: "She ___ happy yesterday.", a: ["was"] },
      { q: "They ___ at the beach.", a: ["were"] },
      { q: "I ___ tired after school.", a: ["was"] },
      { q: "___ you at home last night?", a: ["Were"] },
      { q: "My friends ___ late.", a: ["were"] },
    ] },
    { k: 5, topic: "Use of English · Sentences", type: "order", title: "Put the words in order to make a sentence.", help: "[[Ordena las palabras para formar una frase.]]", items: [
      { w: "Where were you yesterday?" },
      { w: "Whose phone is this?" },
      { w: "It was my grandma's birthday" },
      { w: "Can I borrow your bike?" }
    ]},
    { k: 6, topic: "Reading", type: "choice", title: "Read the text. Are the sentences true or false?", help: "[[Lee el texto. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "The family was on holiday at the beach.", o: ["True", "False"], a: 1 },
      { q: "Mum was very worried.", o: ["True", "False"], a: 0 },
      { q: "Grandpa's phone was in his pocket.", o: ["True", "False"], a: 1 },
      { q: "Grandpa was near the lake.", o: ["True", "False"], a: 0 },
      { q: "Grandpa was lost.", o: ["True", "False"], a: 1 }
    ]},
    { k: 7, topic: "Reading", type: "choice", title: "Read the text again. Choose the correct answer.", help: "[[Vuelve a leer el texto. Elige la respuesta correcta.]]", items: [
      { q: "What time was it?", o: ["Six o'clock", "Seven o'clock", "Ten o'clock"], a: 0 },
      { q: "Who found Grandpa?", o: ["Mum", "Marta", "The uncle"], a: 1 },
      { q: "What was Grandpa doing?", o: ["Sleeping", "Swimming", "Watching the birds"], a: 2 }
    ]},
    { k: 8, topic: "Listening", type: "choice", title: "Listen. Choose the correct answer.", help: "[[Escucha. Elige la respuesta correcta.]]", items: [
      { q: "Where does Lucy want to go?", o: ["To Sara's house", "To the park", "To the cinema"], a: 0 },
      { q: "When did she do her homework?", o: ["Before breakfast", "After lunch", "In the evening"], a: 1 },
      { q: "What time must she be home?", o: ["At six", "At seven", "At eight"], a: 1 },
      { q: "Whose bike does she take?", o: ["Her dad's", "Her mum's", "Her brother's"], a: 2 }
    ]},
    { k: 9, topic: "Listening", type: "match", title: "Listen again. Match the questions and the answers.", help: "[[Vuelve a escuchar. Une las preguntas con las respuestas.]]", pairs: [
      ["Can I go to Sara's house?", "OK then. You can go."],
      ["Can I borrow your bike?", "No, you can't. It's too big."],
      ["Whose helmet can I use?", "Use mine."]
    ]},
    { k: 10, topic: "Writing", type: "write", title: "Write an invitation to a friend.", help: "[[Escribe una invitación a un amigo.]] Say what, when and where.", items: [
      { img: "1F389", q: "Would you like to come to ___?", free: true },
      { img: "1F4C5", q: "It's on ___ at ___", free: true },
      { img: "1F3E0", q: "It's at ___", free: true },
      { img: "1F381", q: "Please bring ___", free: true }
    ]},
    { k: 11, topic: "Write it! · mine / yours / his / hers", type: "write", title: "Write mine, yours, his, hers or ours.", help: "[[Escribe mine, yours, his, hers u ours.]]", words: ["mine", "yours", "his", "hers", "ours"], items: [
      { q: "This is my bag. This bag is ___.", a: ["mine"] },
      { q: "That is your pen. That pen is ___.", a: ["yours"] },
      { q: "It's Sara's phone. It's ___.", a: ["hers"] },
      { q: "These are our dogs. They're ___.", a: ["ours"] },
      { q: "That's Tom's jacket. That jacket is ___.", a: ["his"] },
    ] },
    { k: 12, topic: "Write it! · was / were", type: "write", title: "Make questions. Write the whole question.", help: "[[Haz preguntas. Escribe la pregunta entera.]] Was … ? Were … ?", items: [
      { q: "She was at home. → ___", a: ["Was she at home?"] },
      { q: "They were happy. → ___", a: ["Were they happy?"] },
      { q: "The film was scary. → ___", a: ["Was the film scary?"] },
      { q: "You were at the party. → ___", a: ["Were you at the party?"] },
      { q: "Grandpa was tired. → ___", a: ["Was Grandpa tired?"] },
    ] },
    { k: 13, topic: "Write it! · was / were", type: "write", title: "Answer the questions. Write short answers.", help: "[[Responde a las preguntas. Escribe respuestas cortas.]] ✓ = yes, ✗ = no.", items: [
      { q: "Was your aunt at the wedding? ___", a: ["Yes, she was."], h: "✓ yes" },
      { q: "Were your cousins angry? ___", a: ["No, they weren't."], h: "✗ no" },
      { q: "Was the test difficult? ___", a: ["No, it wasn't."], h: "✗ no" },
      { q: "Were you scared? ___", a: ["Yes, I was."], h: "✓ yes" },
      { q: "Was your dad proud of you? ___", a: ["Yes, he was."], h: "✓ yes" },
    ] },
  ]
}
// ───────────────────────────── UNIT 5 ─────────────────────────────
,{
  id: "u5", title: "Unit 5 · My home",
  theory: [
    { at: 0, title: "Words: the house", img: "1F3E0",
      cards: [
        { img: "1F373", en: "kitchen", es: "cocina" }, { img: "1F6CF", en: "bedroom", es: "dormitorio" },
        { img: "1F6C1", en: "bathroom", es: "baño" }, { img: "1F6CB", en: "living room", es: "salón" },
        { img: "1F37D", en: "dining room", es: "comedor" }, { img: "1F333", en: "garden", es: "jardín" }
      ],
      cards2title: "Furniture",
      cards2: [
        { img: "1F6CB", en: "sofa", es: "sofá" }, { img: "1FA91", en: "armchair", es: "sillón" },
        { img: "1FA9E", en: "mirror", es: "espejo" }, { img: "1F6BF", en: "shower", es: "ducha" },
        { img: "1F6BD", en: "toilet", es: "váter" }, { img: "1F4A1", en: "lamp", es: "lámpara" },
        { img: "1F5C4", en: "wardrobe", es: "armario" }, { img: "1F4DA", en: "shelves", es: "estantes" }
      ]
    },
    { at: 4, title: "Past simple: regular verbs", img: "23EA",
      rule: "We use the past simple for **finished** actions in the past: **yesterday, last week, in 2020**. [[Usamos el pasado simple para acciones terminadas en el pasado.]]",
      table: { head: ["Rule", "Examples"], rows: [
        ["+ **-ed**", "play → play**ed**, watch → watch**ed**"],
        ["-e → + **-d**", "like → like**d**, dance → dance**d**"],
        ["short verb → **double** + -ed", "stop → sto**pp**ed, plan → pla**nn**ed"],
        ["consonant + y → **-ied**", "study → stud**ied**, try → tr**ied**"]
      ]},
      steps: [ "✓ I **watched** TV yesterday.", "✗ I **didn't watch** TV yesterday. (didn't + verb, no -ed!)" ],
      careful: [ "Say the -ed: play**ed** /d/ · work**ed** /t/ · want**ed** /ɪd/" ]
    },
    { at: 7, title: "bored or boring? · quite, very, really", img: "1F971",
      table: { head: ["-ed: how I feel", "-ing: how the thing is"], rows: [
        ["I'm **bored**.", "The film is **boring**."],
        ["I'm **interested** in music.", "Music is **interesting**."],
        ["I'm **relaxed**.", "A hot bath is **relaxing**."],
        ["I'm **amazed**!", "It's an **amazing** house!"]
      ]},
      rule2: "**quite** big (a bit) · **very** big · **really** big [[quite = bastante; very / really = muy]]"
    },
    { at: 10, title: "Reading: A house made of bottles", img: "1F4D6", reading: true,
      text: [
        { img: "1F3D7", p: "Last year, the people of a small town in Argentina built a very unusual house. They didn't use bricks. They used plastic bottles!" },
        { img: "1F37E", p: "Children from the town collected the bottles. They collected more than ten thousand bottles in two months." },
        { img: "1F3E0", p: "The house has got a kitchen, a living room, two bedrooms and a bathroom. The walls are bottles filled with sand." },
        { img: "2600", p: "In the summer the house is quite cool, and in the winter it's really warm. The light in the rooms is amazing because of the coloured bottles." },
        { img: "1F46A", p: "Now a family lives there. They were very surprised when the town gave them the house. 'It's the most interesting house in the world!' they said." }
      ]
    },
    { at: 12, title: "Listening: My favourite room", img: "1F3A7", listen: true,
      text: [
        { v: "bf_lily:kid", p: "Hi, I'm Sophie. My favourite room is my bedroom. It's quite small, but it's really comfortable. I've got a big bed and lots of shelves with books. I feel relaxed there." },
        { v: "bm_fable:kid", p: "I'm Daniel and I love our kitchen. Last weekend my dad and I cooked a big lunch for the whole family. We tried a new recipe and everybody liked it." },
        { v: "bf_alice:kid", p: "My name's Mia. For me it's the garden. We've got a tree and I often sit under it and read. Yesterday I watched the birds there for an hour. It was amazing!" }
      ]
    },
    { at: 14, title: "Writing: Last weekend", voice: "teen_girl", img: "1F4DD", reading: true,
      rule: "Read Hugo's blog post. Then write about your weekend. [[Lee el post del blog de Hugo. Luego escribe sobre tu fin de semana.]]",
      text: [ { img: "1F466", p: "Last weekend I stayed at my grandparents' house. On Saturday we played cards and I helped my grandma in the garden. On Sunday it rained, so we watched a film. It was really relaxing!" } ]
    },
    { at: 15, title: "Write it!", img: "270F", rule: "Now you write. Write the whole answer and check your spelling! [[Ahora escribes tú. Escribe la respuesta entera y revisa la ortografía.]]" },
    { at: 18, title: "Speaking", img: "1F4AC",
      rule: "Describe your home. Make suggestions. [[Describe tu casa. Haz sugerencias.]]",
      examples: [ "What's your favourite room? Why?", "What's in your bedroom?", "What did you do last weekend?", "Where do you feel relaxed?", "Let's paint my bedroom! What colour?" ],
      careful: [ "Suggestions: Let's… · Why don't we…? · How about…? — Good idea! / I'm not sure." ]
    }
  ],
  ex: [
    { k: 0, topic: "Use of English · Rooms", type: "choice", title: "Where do you do these things? Choose the correct room.", help: "[[¿Dónde haces estas cosas? Elige la habitación correcta.]]", items: [
      { img: "1F373", q: "You cook in the ___.", o: ["kitchen", "bedroom", "garden"], a: 0 },
      { img: "1F6CF", q: "You sleep in the ___.", o: ["bathroom", "bedroom", "dining room"], a: 1 },
      { img: "1F6BF", q: "You have a shower in the ___.", o: ["living room", "kitchen", "bathroom"], a: 2 },
      { img: "1F4FA", q: "You watch TV in the ___.", o: ["living room", "garden", "bathroom"], a: 0 },
      { img: "1F333", q: "You play football in the ___.", o: ["bedroom", "garden", "kitchen"], a: 1 }
    ]},
    { k: "w0", topic: "Use of English · Rooms", type: "write", title: "Now write the words.", help: "[[Ahora escribe las palabras.]] The letters help you.", items: [
      { img: "1F6CF", q: "I sleep in my ___.", a: ["bedroom"], h: "b _ _ _ _ _ _" },
      { img: "1F373", q: "Dad cooks in the ___.", a: ["kitchen"], h: "k _ _ _ _ _ _" },
      { img: "1F6C1", q: "I have a bath in the ___.", a: ["bathroom"], h: "b _ _ _ _ _ _ _" },
      { img: "1F4FA", q: "We watch TV in the ___.", a: ["living room"], h: "l _ _ _ _ _   _ _ _ _" },
      { img: "1F33B", q: "The flowers are in the ___.", a: ["garden"], h: "g _ _ _ _ _" },
    ] },
    { k: 1, topic: "Use of English · Furniture", type: "choice", title: "Look at the picture. Choose the correct word.", help: "[[Mira el dibujo. Elige la palabra correcta.]]", items: [
      { img: "1F6CB", q: "It's a ___.", o: ["sofa", "shower", "lamp"], a: 0 },
      { img: "1FA9E", q: "It's a ___.", o: ["wardrobe", "mirror", "toilet"], a: 1 },
      { img: "1F4A1", q: "It's a ___.", o: ["lamp", "sofa", "shelf"], a: 0 },
      { img: "1F5C4", q: "Put your clothes in the ___.", o: ["shower", "wardrobe", "mirror"], a: 1 },
      { img: "1F6BD", q: "It's a ___.", o: ["armchair", "lamp", "toilet"], a: 2 }
    ]},
    { k: "w1", topic: "Use of English · Furniture", type: "write", title: "Now write the words.", help: "[[Ahora escribe las palabras.]] The letters help you.", items: [
      { img: "1F6CB", q: "Sit on the ___.", a: ["sofa"], h: "s _ _ _" },
      { img: "1FA9E", q: "Look in the ___.", a: ["mirror"], h: "m _ _ _ _ _" },
      { img: "1F4A1", q: "Turn on the ___.", a: ["lamp"], h: "l _ _ _" },
      { img: "1F6BF", q: "I have a ___ every morning.", a: ["shower"], h: "s _ _ _ _ _" },
      { img: "1F6BD", q: "Where's the ___?", a: ["toilet"], h: "t _ _ _ _ _" },
    ] },
    { k: 2, topic: "Use of English · Past simple", type: "write", title: "Write the past simple.", help: "[[Escribe el pasado simple.]] Example: play → played", items: [
      { q: "watch → ___", a: ["watched"] },
      { q: "like → ___", a: ["liked"] },
      { q: "stop → ___", a: ["stopped"] },
      { q: "study → ___", a: ["studied"] },
      { q: "stay → ___", a: ["stayed"] },
      { q: "try → ___", a: ["tried"] }
    ]},
    { k: 3, topic: "Use of English · Past simple", type: "choice", title: "Choose the correct words.", help: "[[Elige las palabras correctas.]]", items: [
      { q: "Yesterday I ___ football with my friends.", o: ["play", "played", "playing"], a: 1 },
      { q: "We ___ watch TV last night.", o: ["didn't", "don't", "not"], a: 0 },
      { q: "She didn't ___ the film.", o: ["liked", "like", "likes"], a: 1 },
      { q: "Last summer they ___ in a big hotel.", o: ["stay", "stayed", "staied"], a: 1 },
      { q: "I ___ my room on Saturday.", o: ["cleaned", "clean", "cleaning"], a: 0 }
    ]},
    { k: "w3", topic: "Use of English · Past simple", type: "write", title: "Now write the verb in the past simple.", help: "[[Ahora escribe el verbo en pasado simple.]] -ed · didn't + verb", items: [
      { q: "I ___ my grandma yesterday. (visit)", a: ["visited"] },
      { q: "We ___ a film last night. (watch)", a: ["watched"] },
      { q: "She didn't ___ the piano. (play)", a: ["play"] },
      { q: "He ___ dinner for us. (cook)", a: ["cooked"] },
      { q: "They ___ at home on Sunday. (stay)", a: ["stayed"] },
    ] },
    { k: 4, topic: "Use of English · -ed or -ing?", type: "choice", title: "Choose the correct word.", help: "[[Elige la palabra correcta.]]", items: [
      { q: "This film is really ___.", o: ["bored", "boring"], a: 1 },
      { q: "I'm ___ in history.", o: ["interested", "interesting"], a: 0 },
      { q: "A hot shower is ___.", o: ["relaxed", "relaxing"], a: 1 },
      { q: "We were ___ by the Lego house!", o: ["amazed", "amazing"], a: 0 },
      { q: "My little brother is so ___!", o: ["annoyed", "annoying"], a: 1 }
    ]},
    { k: "w4", topic: "Use of English · -ed or -ing?", type: "write", title: "Now write the word with -ed or -ing.", help: "[[Ahora escribe la palabra con -ed o -ing.]] I'm bored. · It's boring.", items: [
      { q: "This book is very ___. (interest)", a: ["interesting"] },
      { q: "I'm ___. Let's play a game! (bore)", a: ["bored"] },
      { q: "The beach is ___. (relax)", a: ["relaxing"] },
      { q: "I'm ___ with my brother! (annoy)", a: ["annoyed"] },
      { q: "The castle was ___! (amaze)", a: ["amazing"] },
    ] },
    { k: 5, topic: "Use of English · Sentences", type: "order", title: "Put the words in order to make a sentence.", help: "[[Ordena las palabras para formar una frase.]]", items: [
      { w: "I didn't watch TV yesterday" },
      { w: "Our kitchen is quite small" },
      { w: "Why don't we paint the living room?" },
      { w: "We stayed at home last weekend" }
    ]},
    { k: 6, topic: "Reading", type: "choice", title: "Read the text. Are the sentences true or false?", help: "[[Lee el texto. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "The house is in Argentina.", o: ["True", "False"], a: 0 },
      { q: "They used a lot of bricks.", o: ["True", "False"], a: 1 },
      { q: "Children collected the bottles.", o: ["True", "False"], a: 0 },
      { q: "The house has got three bedrooms.", o: ["True", "False"], a: 1 },
      { q: "The house is cold in the winter.", o: ["True", "False"], a: 1 }
    ]},
    { k: 7, topic: "Reading", type: "choice", title: "Read the text again. Choose the correct answer.", help: "[[Vuelve a leer el texto. Elige la respuesta correcta.]]", items: [
      { q: "How many bottles did they collect?", o: ["More than 1,000", "More than 10,000", "100"], a: 1 },
      { q: "What is inside the bottles?", o: ["Water", "Sand", "Paper"], a: 1 },
      { q: "Why is the light amazing?", o: ["The bottles have colours", "There are big lamps", "There are no walls"], a: 0 }
    ]},
    { k: 8, topic: "Listening", type: "choice", title: "Listen. Choose the correct answer.", help: "[[Escucha. Elige la respuesta correcta.]]", items: [
      { q: "What's Sophie's favourite room?", o: ["The kitchen", "Her bedroom", "The garden"], a: 1 },
      { q: "What did Daniel and his dad do last weekend?", o: ["They cooked lunch", "They painted the kitchen", "They watched a film"], a: 0 },
      { q: "What does Mia often do in the garden?", o: ["She plays football", "She reads", "She sleeps"], a: 1 },
      { q: "What did Mia watch yesterday?", o: ["A film", "Football", "Birds"], a: 2 }
    ]},
    { k: 9, topic: "Listening", type: "match", title: "Listen again. Match the people and their favourite place.", help: "[[Vuelve a escuchar. Une a las personas con su lugar favorito.]]", pairs: [
      ["Sophie", "her bedroom"], ["Daniel", "the kitchen"], ["Mia", "the garden"]
    ]},
    { k: 10, topic: "Writing", type: "write", title: "Write about your last weekend.", help: "[[Escribe sobre tu último fin de semana.]] Use the past simple: played, watched, stayed…", items: [
      { img: "1F4C5", q: "Last weekend I ___", free: true },
      { img: "2600", q: "On Saturday I ___", free: true },
      { img: "1F319", q: "On Sunday I ___", free: true },
      { img: "1F60A", q: "It was ___", free: true }
    ]},
    { k: 11, topic: "Write it! · Past simple", type: "write", title: "Write the verb in the past simple.", help: "[[Escribe el verbo en pasado simple.]] -ed, -d or -ied", items: [
      { q: "Yesterday I ___ my room. (tidy)", a: ["tidied"] },
      { q: "We ___ in the garden on Sunday. (play)", a: ["played"] },
      { q: "They ___ to a new house last week. (move)", a: ["moved"] },
      { q: "The film ___ at eight o'clock. (start)", a: ["started"] },
      { q: "My sister ___ the kitchen. (clean)", a: ["cleaned"] },
    ] },
    { k: 12, topic: "Write it! · Past simple", type: "write", title: "Make the sentences negative. Write the whole sentence.", help: "[[Haz las frases negativas. Escribe la frase entera.]] didn't + verb", items: [
      { q: "I watched TV last night. → ___", a: ["I didn't watch TV last night."] },
      { q: "She painted her bedroom. → ___", a: ["She didn't paint her bedroom."] },
      { q: "We stayed at home. → ___", a: ["We didn't stay at home."] },
      { q: "He liked the house. → ___", a: ["He didn't like the house."] },
      { q: "They cooked dinner. → ___", a: ["They didn't cook dinner."] },
    ] },
    { k: 13, topic: "Write it! · -ed or -ing?", type: "write", title: "Write the word with -ed or -ing.", help: "[[Escribe la palabra con -ed o -ing.]]", items: [
      { q: "The film was really ___. I fell asleep. (bore)", a: ["boring"] },
      { q: "I'm very ___ in animals. (interest)", a: ["interested"] },
      { q: "We were ___ by the bottle house! (amaze)", a: ["amazed"] },
      { q: "This game is so ___! (excite)", a: ["exciting"] },
      { q: "I was ___ after the long walk. (tire)", a: ["tired"] },
    ] },
  ]
}
// ───────────────────────────── UNIT 6 ─────────────────────────────
,{
  id: "u6", title: "Unit 6 · Friends and the past",
  theory: [
    { at: 0, title: "Words: when? and what are they like?", img: "1F46B",
      rule: "Past time words: **yesterday, yesterday morning, last night, last week, last year, two days ago, an hour ago**. [[Palabras de tiempo pasado: ayer, anoche, la semana pasada, hace dos días…]]",
      cards: [
        { img: "1F60A", en: "cheerful", es: "alegre" }, { img: "1F60E", en: "confident", es: "seguro de sí mismo" },
        { img: "1F60C", en: "easy-going", es: "tranquilo" }, { img: "1F602", en: "funny", es: "divertido" },
        { img: "1F381", en: "generous", es: "generoso" }, { img: "1F91D", en: "helpful", es: "servicial" },
        { img: "1F9E0", en: "intelligent", es: "inteligente" }, { img: "1F612", en: "jealous", es: "celoso" },
        { img: "1F634", en: "lazy", es: "vago" }, { img: "1F64F", en: "patient", es: "paciente" }
      ]
    },
    { at: 4, title: "Past simple: irregular verbs", img: "1F504",
      rule: "Many common verbs are **irregular**: no -ed! Learn them. [[Muchos verbos comunes son irregulares: ¡sin -ed! Apréndelos.]]",
      table: { head: ["Verb", "Past", "Verb", "Past"], rows: [
        ["go", "**went**", "see", "**saw**"],
        ["have", "**had**", "make", "**made**"],
        ["come", "**came**", "give", "**gave**"],
        ["get", "**got**", "buy", "**bought**"],
        ["eat", "**ate**", "think", "**thought**"],
        ["find", "**found**", "sing", "**sang**"]
      ]},
      careful: [ "Negative: I **didn't go** (not: didn't went)." ]
    },
    { at: 6, title: "Past simple questions", img: "2753",
      table: { head: ["Question", "Short answer"], rows: [
        ["**Did** you **go** to the party?", "Yes, I **did**. / No, I **didn't**."],
        ["**Did** she **see** the film?", "Yes, she **did**. / No, she **didn't**."],
        ["**What did** you **eat**?", "I ate pizza."],
        ["**Where did** they **meet**?", "They met at school."]
      ]},
      careful: [ "After **did** the verb is normal: Did you **see**…? (not: Did you saw)", "**a friend of mine** = one of my friends." ]
    },
    { at: 9, title: "Reading: How we met", voice: "teen_boy", img: "1F4D6", reading: true,
      text: [
        { img: "1F466", p: "My name is Carlos and my best friend is Ahmed. We met three years ago on the first day at a new school." },
        { img: "1F3EB", p: "I didn't know anybody and I was really nervous. At lunch I sat alone. Then a boy came to my table and said: 'Can I sit here?' That was Ahmed." },
        { img: "26BD", p: "We talked about football for the whole lunch. After school we went to the park and played together. He was funny and very easy-going." },
        { img: "1F381", p: "Last month it was my birthday. Ahmed gave me a football shirt from my favourite team. He's really generous!" },
        { img: "1F91D", p: "Ahmed is a friend for life. He's always helpful and he never gets jealous. I'm very lucky." }
      ]
    },
    { at: 11, title: "Listening: A great weekend", img: "1F3A7", listen: true, cast: { "Anna": "bf_lily:kid", "Tom": "bm_fable:kid" },
      text: [
        { p: "Anna: Hi Tom! Did you have a good weekend?" },
        { p: "Tom: Yes, I did! On Saturday I went to the beach with my cousin." },
        { p: "Anna: Did you swim?" },
        { p: "Tom: No, I didn't. The water was too cold! But we played volleyball and we had ice cream." },
        { p: "Anna: Nice! What did you do on Sunday?" },
        { p: "Tom: I saw a film with my dad. It was about a dog in space. It was really funny. And you?" },
        { p: "Anna: I made a cake for my grandma. She loved it!" }
      ]
    },
    { at: 13, title: "Writing: An apology", voice: "teen_boy", img: "1F4DD", reading: true,
      rule: "Read Jake's message. Then write an apology. Say sorry, explain and offer something. [[Lee el mensaje de Jake. Luego escribe una disculpa. Pide perdón, explica y ofrece algo.]]",
      text: [ { img: "1F4E7", p: "Hi Lisa, I'm really sorry I forgot your birthday. It was a terrible thing to do. I had a lot of homework and I didn't look at my phone. I've got a present for you. Can we meet on Friday? Jake" } ]
    },
    { at: 14, title: "Write it!", img: "270F", rule: "Now you write. Write the whole answer and check your spelling! [[Ahora escribes tú. Escribe la respuesta entera y revisa la ortografía.]]" },
    { at: 17, title: "Speaking", img: "1F4AC",
      rule: "Talk about friends and about the past. [[Habla de los amigos y del pasado.]]",
      examples: [ "Who is your best friend? How did you meet?", "What is your best friend like?", "What did you do last weekend?", "Did you see a good film last month?", "What do you like doing alone? And with friends?" ],
      careful: [ "Useful: We met… ago · He's / She's really… · Last… I went / saw / had…" ]
    }
  ],
  ex: [
    { k: 0, topic: "Use of English · Personality", type: "choice", title: "Read and choose the correct word.", help: "[[Lee y elige la palabra correcta.]]", items: [
      { q: "She always helps people. She's ___.", o: ["helpful", "lazy", "jealous"], a: 0 },
      { q: "He makes us laugh all the time. He's ___.", o: ["patient", "funny", "lazy"], a: 1 },
      { q: "He never does his homework. He's ___.", o: ["intelligent", "generous", "lazy"], a: 2 },
      { q: "She gives presents to everybody. She's ___.", o: ["generous", "jealous", "confident"], a: 0 },
      { q: "He isn't scared to speak in class. He's ___.", o: ["lazy", "confident", "jealous"], a: 1 }
    ]},
    { k: "w0", topic: "Use of English · Personality", type: "write", title: "Now write the correct word.", help: "[[Ahora escribe la palabra correcta.]]", words: ["helpful", "funny", "lazy", "generous", "confident"], items: [
      { q: "He tells great jokes. He's ___.", a: ["funny"] },
      { q: "She always does the washing-up. She's ___.", a: ["helpful"] },
      { q: "He stays in bed all day. He's ___.", a: ["lazy"] },
      { q: "She shares her sweets. She's ___.", a: ["generous"] },
      { q: "She sings in front of the whole school. She's ___.", a: ["confident"] },
    ] },
    { k: 1, topic: "Use of English · Time words", type: "choice", title: "Choose the correct word.", help: "[[Elige la palabra correcta.]]", items: [
      { q: "I saw him ___ night.", o: ["last", "ago", "yesterday"], a: 0 },
      { q: "We met two years ___.", o: ["last", "ago", "yesterday"], a: 1 },
      { q: "I played tennis ___ morning.", o: ["last", "ago", "yesterday"], a: 2 },
      { q: "They went to Paris ___ summer.", o: ["last", "ago", "yesterday"], a: 0 }
    ]},
    { k: "w1", topic: "Use of English · Time words", type: "write", title: "Now write last, ago or yesterday.", help: "[[Ahora escribe last, ago o yesterday.]]", words: ["last", "ago", "yesterday"], items: [
      { q: "I went to the cinema ___ week.", a: ["last"] },
      { q: "She called me three days ___.", a: ["ago"] },
      { q: "We played football ___ afternoon.", a: ["yesterday"] },
      { q: "He was in London ___ year.", a: ["last"] },
      { q: "I saw her ten minutes ___.", a: ["ago"] },
    ] },
    { k: 2, topic: "Use of English · Irregular verbs", type: "match", title: "Match the verbs and their past forms.", help: "[[Une los verbos con sus formas en pasado.]]", pairs: [
      ["go", "went"], ["see", "saw"], ["have", "had"], ["make", "made"], ["give", "gave"], ["buy", "bought"]
    ]},
    { k: 3, topic: "Use of English · Irregular verbs", type: "write", title: "Write the past simple.", help: "[[Escribe el pasado simple.]]", items: [
      { q: "Yesterday I ___ to the cinema. (go)", a: ["went"] },
      { q: "We ___ pizza for dinner. (eat)", a: ["ate"] },
      { q: "She ___ a great film. (see)", a: ["saw"] },
      { q: "My dad ___ a new bike. (buy)", a: ["bought"] },
      { q: "They ___ home at ten. (come)", a: ["came"] }
    ]},
    { k: 4, topic: "Use of English · Questions", type: "choice", title: "Choose the correct words.", help: "[[Elige las palabras correctas.]]", items: [
      { q: "___ you go to school yesterday?", o: ["Did", "Do", "Were"], a: 0 },
      { q: "Did she ___ the film?", o: ["saw", "see", "seeing"], a: 1 },
      { q: "What ___ you have for lunch?", o: ["did", "do", "was"], a: 0 },
      { q: "Did you play football? — No, I ___.", o: ["don't", "didn't", "wasn't"], a: 1 },
      { q: "I ___ go to the party.", o: ["didn't", "don't", "wasn't"], a: 0 }
    ]},
    { k: "w4", topic: "Use of English · Questions", type: "write", title: "Now write the correct word.", help: "[[Ahora escribe la palabra correcta.]]", words: ["did", "didn't", "go", "see"], items: [
      { q: "___ you like the film?", a: ["Did"] },
      { q: "Where ___ you go on holiday?", a: ["did"] },
      { q: "Did he ___ to school yesterday?", a: ["go"] },
      { q: "Did she visit you? — No, she ___.", a: ["didn't"] },
      { q: "Did you ___ the match?", a: ["see"] },
    ] },
    { k: 5, topic: "Use of English · Questions", type: "order", title: "Put the words in order to make a question.", help: "[[Ordena las palabras para formar una pregunta.]]", items: [
      { w: "Did you have a good weekend?" },
      { w: "Where did you meet your best friend?" },
      { w: "What did you eat for dinner?" },
      { w: "Did she go to the party?" }
    ]},
    { k: 6, topic: "Reading", type: "choice", title: "Read the text. Are the sentences true or false?", help: "[[Lee el texto. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "Carlos and Ahmed met three years ago.", o: ["True", "False"], a: 0 },
      { q: "Carlos wasn't nervous on the first day.", o: ["True", "False"], a: 1 },
      { q: "Ahmed sat at Carlos's table.", o: ["True", "False"], a: 0 },
      { q: "They talked about music.", o: ["True", "False"], a: 1 },
      { q: "Ahmed gave Carlos a football shirt.", o: ["True", "False"], a: 0 }
    ]},
    { k: 7, topic: "Reading", type: "choice", title: "Read the text again. Choose the correct answer.", help: "[[Vuelve a leer el texto. Elige la respuesta correcta.]]", items: [
      { q: "Where did they go after school?", o: ["To the beach", "To the park", "To the cinema"], a: 1 },
      { q: "What is Ahmed like?", o: ["Funny and easy-going", "Lazy and jealous", "Quiet and boring"], a: 0 },
      { q: "When was Carlos's birthday?", o: ["Last week", "Last month", "Last year"], a: 1 }
    ]},
    { k: 8, topic: "Listening", type: "choice", title: "Listen. Choose the correct answer.", help: "[[Escucha. Elige la respuesta correcta.]]", items: [
      { q: "Where did Tom go on Saturday?", o: ["To the beach", "To the mountains", "To the cinema"], a: 0 },
      { q: "Why didn't he swim?", o: ["He was ill", "The water was too cold", "He didn't have time"], a: 1 },
      { q: "What was the film about?", o: ["A cat at school", "A dog in space", "A football team"], a: 1 },
      { q: "What did Anna make?", o: ["A cake", "Pizza", "A present"], a: 0 }
    ]},
    { k: 9, topic: "Listening", type: "choice", title: "Listen again. Are the sentences true or false?", help: "[[Vuelve a escuchar. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "Tom went to the beach with his cousin.", o: ["True", "False"], a: 0 },
      { q: "They played football.", o: ["True", "False"], a: 1 },
      { q: "Tom saw the film with his mum.", o: ["True", "False"], a: 1 },
      { q: "Anna's grandma loved the cake.", o: ["True", "False"], a: 0 }
    ]},
    { k: 10, topic: "Writing", type: "write", title: "Write an apology to a friend.", help: "[[Escribe una disculpa a un amigo.]] Say sorry, explain why and offer something.", items: [
      { img: "1F614", q: "I'm really sorry I ___", free: true },
      { img: "2753", q: "I ___ because ___", free: true },
      { img: "1F381", q: "Can we ___?", free: true }
    ]},
    { k: 11, topic: "Write it! · Irregular verbs", type: "write", title: "Write the verb in the past simple. Be careful: these verbs are irregular.", help: "[[Escribe el verbo en pasado simple. Cuidado: estos verbos son irregulares.]]", items: [
      { q: "I ___ my best friend at school. (meet)", a: ["met"] },
      { q: "We ___ to the beach last summer. (go)", a: ["went"] },
      { q: "She ___ me a nice present. (give)", a: ["gave"] },
      { q: "He ___ a funny joke. (tell)", a: ["told"] },
      { q: "I ___ a strange noise last night. (hear)", a: ["heard"] },
    ] },
    { k: 12, topic: "Write it! · Past simple questions", type: "write", title: "Make questions. Write the whole question.", help: "[[Haz preguntas. Escribe la pregunta entera.]] Did + verb", items: [
      { q: "She went to the cinema. → ___", a: ["Did she go to the cinema?"] },
      { q: "You saw the match. → ___", a: ["Did you see the match?"] },
      { q: "They had a good time. → ___", a: ["Did they have a good time?"] },
      { q: "He made a cake. → ___", a: ["Did he make a cake?"] },
      { q: "You met Sara yesterday. → ___", a: ["Did you meet Sara yesterday?"] },
    ] },
    { k: 13, topic: "Write it! · Past simple questions", type: "write", title: "Answer the questions. Write short answers.", help: "[[Responde a las preguntas. Escribe respuestas cortas.]] ✓ = yes, ✗ = no.", items: [
      { q: "Did you go to the party? ___", a: ["Yes, I did."], h: "✓ yes" },
      { q: "Did Tom win the race? ___", a: ["No, he didn't."], h: "✗ no" },
      { q: "Did your friends come to your house? ___", a: ["Yes, they did."], h: "✓ yes" },
      { q: "Did she buy a present? ___", a: ["No, she didn't."], h: "✗ no" },
      { q: "Did you see the film? ___", a: ["No, I didn't."], h: "✗ no" },
    ] },
  ]
}
// ───────────────────────────── UNIT 7 ─────────────────────────────
,{
  id: "u7", title: "Unit 7 · Gadgets and housework",
  theory: [
    { at: 0, title: "Words: gadgets and housework", img: "1F50C",
      cards: [
        { img: "1F4BB", en: "laptop", es: "portátil" }, { img: "1F4F1", en: "tablet", es: "tableta" },
        { img: "1F4F7", en: "digital camera", es: "cámara digital" }, { img: "1F3A7", en: "headphones", es: "auriculares" },
        { img: "1F3AE", en: "games console", es: "videoconsola" }, { img: "1F526", en: "torch", es: "linterna" },
        { img: "1F522", en: "calculator", es: "calculadora" }, { img: "1F4FA", en: "remote control", es: "mando a distancia" }
      ],
      cards2title: "Housework",
      cards2: [
        { img: "1F9F9", en: "tidy up", es: "ordenar" }, { img: "1F6CF", en: "make the bed", es: "hacer la cama" },
        { img: "1F37D", en: "set the table", es: "poner la mesa" }, { img: "1F9FC", en: "do the washing-up", es: "fregar los platos" },
        { img: "1F6D2", en: "do the shopping", es: "hacer la compra" }, { img: "1F373", en: "do the cooking", es: "cocinar" }
      ]
    },
    { at: 4, title: "have to / don't have to", img: "2705",
      rule: "**have to** = it's necessary. **don't have to** = it isn't necessary. [[have to = es necesario; don't have to = no es necesario.]]",
      table: { head: ["", "✓", "✗", "?"], rows: [
        ["I / you / we / they", "I **have to** tidy my room.", "I **don't have to** cook.", "**Do** you **have to** help?"],
        ["he / she / it", "She **has to** walk the dog.", "She **doesn't have to** cook.", "**Does** she **have to** help?"]
      ]}
    },
    { at: 7, title: "should / shouldn't · mustn't", img: "1F4A1",
      table: { head: ["", "Meaning", "Example"], rows: [
        ["**should**", "it's a good idea", "You're tired. You **should** go to bed."],
        ["**shouldn't**", "it's a bad idea", "You **shouldn't** eat so many sweets."],
        ["**mustn't**", "don't do it! (rule)", "You **mustn't** use phones in class."],
        ["**don't have to**", "it isn't necessary", "You **don't have to** wear a uniform."]
      ]},
      careful: [ "should and mustn't: same form for everybody: he **should** (not: shoulds)." ]
    },
    { at: 10, title: "Reading: Robo-Max, the robot helper", img: "1F4D6", reading: true,
      text: [
        { img: "1F916", p: "It's the year 2060. Robo-Max is a robot that does the housework. Thousands of families have got one." },
        { img: "1F9F9", p: "Robo-Max makes the beds, does the washing-up and tidies up the bedrooms. Children don't have to help at home any more!" },
        { img: "1F373", p: "It can also do the cooking. You just say: 'Pasta for four, please!' Ten minutes later, dinner is on the table." },
        { img: "26A0", p: "But there are some rules. You mustn't give Robo-Max water, and you shouldn't leave it in the garden when it rains." },
        { img: "1F914", p: "Is it a good idea? Some parents think children should still do some housework. What do you think?" }
      ]
    },
    { at: 12, title: "Listening: Rules at home", img: "1F3A7", listen: true, cast: { "Interviewer": "bf_emma", "Ben": "bm_fable:kid" },
      text: [
        { p: "Interviewer: Hi Ben. Do you have to help at home?" },
        { p: "Ben: Yes, I do. I have to make my bed every morning and I have to set the table for dinner." },
        { p: "Interviewer: Do you have to do the washing-up?" },
        { p: "Ben: No, I don't. My dad does it. And I don't have to do the shopping." },
        { p: "Interviewer: Are there any rules about gadgets?" },
        { p: "Ben: Yes. I mustn't use my tablet after nine o'clock. My mum says I should read a book in bed." },
        { p: "Interviewer: Is that fair?" },
        { p: "Ben: I think so. I sleep better now!" }
      ]
    },
    { at: 14, title: "Writing: Housework at my house", voice: "teen_girl", img: "1F4DD", reading: true,
      rule: "Read Kate's paragraph. Then write about your house. [[Lee el párrafo de Kate. Luego escribe sobre tu casa.]]",
      text: [ { img: "1F467", p: "At my house I have to set the table every evening and I have to tidy my room on Saturdays. I don't have to do the cooking. My brother has to walk the dog. I think we should all help at home." } ]
    },
    { at: 15, title: "Write it!", img: "270F", rule: "Now you write. Write the whole answer and check your spelling! [[Ahora escribes tú. Escribe la respuesta entera y revisa la ortografía.]]" },
    { at: 18, title: "Speaking", img: "1F4AC",
      rule: "Talk about rules and give advice. [[Habla de normas y da consejos.]]",
      examples: [ "What do you have to do at home?", "What don't you have to do?", "What mustn't you do at school?", "What gadget do you use most?", "I've got a headache. What should I do?" ],
      careful: [ "Asking again: Sorry? · What do you mean? · Can you say that again, please?" ]
    }
  ],
  ex: [
    { k: 0, topic: "Use of English · Gadgets", type: "choice", title: "Look at the picture. Choose the correct word.", help: "[[Mira el dibujo. Elige la palabra correcta.]]", items: [
      { img: "1F3A7", q: "They're ___.", o: ["headphones", "torches", "tablets"], a: 0 },
      { img: "1F526", q: "It's a ___.", o: ["laptop", "torch", "calculator"], a: 1 },
      { img: "1F3AE", q: "It's a ___.", o: ["games console", "camera", "remote control"], a: 0 },
      { img: "1F522", q: "It's a ___.", o: ["tablet", "laptop", "calculator"], a: 2 }
    ]},
    { k: "w0", topic: "Use of English · Gadgets", type: "write", title: "Now write the words.", help: "[[Ahora escribe las palabras.]] The letters help you.", items: [
      { img: "1F3A7", q: "I listen to music with my ___.", a: ["headphones"], h: "h _ _ _ _ _ _ _ _ _" },
      { img: "1F526", q: "It's dark. Where's the ___?", a: ["torch"], h: "t _ _ _ _" },
      { img: "1F3AE", q: "Let's play on the games ___.", a: ["console"], h: "c _ _ _ _ _ _" },
      { img: "1F522", q: "I need a ___ for maths.", a: ["calculator"], h: "c _ _ _ _ _ _ _ _ _" },
      { img: "1F4BB", q: "I do my homework on my ___.", a: ["laptop"], h: "l _ _ _ _ _" },
    ] },
    { k: 1, topic: "Use of English · Housework", type: "choice", title: "Choose the correct word.", help: "[[Elige la palabra correcta.]]", items: [
      { img: "1F6CF", q: "I ___ my bed every morning.", o: ["make", "do", "set"], a: 0 },
      { img: "1F37D", q: "Can you ___ the table, please?", o: ["do", "set", "make"], a: 1 },
      { img: "1F9FC", q: "Dad does the ___ after dinner.", o: ["shopping", "washing-up", "bed"], a: 1 },
      { img: "1F6D2", q: "Mum ___ the shopping on Fridays.", o: ["makes", "does", "sets"], a: 1 },
      { img: "1F9F9", q: "Please ___ up your room!", o: ["tidy", "make", "do"], a: 0 }
    ]},
    { k: "w1", topic: "Use of English · Housework", type: "write", title: "Now write the correct word.", help: "[[Ahora escribe la palabra correcta.]]", words: ["make", "set", "do", "tidy", "washing-up"], items: [
      { q: "Please ___ your bed.", a: ["make"] },
      { q: "I ___ the table for dinner.", a: ["set"] },
      { q: "Can you ___ the shopping?", a: ["do"] },
      { q: "___ your room, please!", a: ["Tidy"] },
      { q: "I do the ___ after lunch.", a: ["washing-up"] },
    ] },
    { k: 2, topic: "Use of English · have to", type: "choice", title: "Choose the correct words.", help: "[[Elige las palabras correctas.]]", items: [
      { q: "I ___ get up early on Mondays.", o: ["have to", "has to"], a: 0 },
      { q: "My sister ___ walk the dog.", o: ["have to", "has to"], a: 1 },
      { q: "It's Sunday! We ___ go to school.", o: ["don't have to", "doesn't have to"], a: 0 },
      { q: "___ you have to wear a uniform?", o: ["Do", "Does"], a: 0 },
      { q: "He ___ do the cooking. Mum does it.", o: ["don't have to", "doesn't have to"], a: 1 }
    ]},
    { k: "w2", topic: "Use of English · have to", type: "write", title: "Now write have to, has to, don't have to or doesn't have to.", help: "[[Ahora escribe have to, has to, don't have to o doesn't have to.]]", words: ["have to", "has to", "don't have to", "doesn't have to"], items: [
      { q: "I ___ do my homework now.", a: ["have to"] },
      { q: "Tom ___ feed the cat every day.", a: ["has to"] },
      { q: "It's Saturday. We ___ get up early.", a: ["don't have to"] },
      { q: "Her school hasn't got a uniform. She ___ wear one.", a: ["doesn't have to"] },
      { q: "You ___ be quiet in the library.", a: ["have to"] },
    ] },
    { k: 3, topic: "Use of English · have to", type: "order", title: "Put the words in order to make a sentence.", help: "[[Ordena las palabras para formar una frase.]]", items: [
      { w: "I have to tidy my room" },
      { w: "She doesn't have to cook" },
      { w: "Do you have to help at home?" },
      { w: "We don't have to wear a uniform" }
    ]},
    { k: 4, topic: "Use of English · should / mustn't", type: "choice", title: "Choose the correct word.", help: "[[Elige la palabra correcta.]]", items: [
      { q: "I'm thirsty. — You ___ drink some water.", o: ["should", "shouldn't"], a: 0 },
      { q: "You ___ eat so much chocolate.", o: ["should", "shouldn't"], a: 1 },
      { q: "You ___ touch it! It's very hot!", o: ["mustn't", "don't have to"], a: 0 },
      { q: "It's free. You ___ pay.", o: ["mustn't", "don't have to"], a: 1 },
      { q: "You ___ run near the swimming pool.", o: ["mustn't", "don't have to"], a: 0 }
    ]},
    { k: "w4", topic: "Use of English · should / mustn't", type: "write", title: "Now write should, shouldn't or mustn't.", help: "[[Ahora escribe should, shouldn't o mustn't.]]", words: ["should", "shouldn't", "mustn't"], items: [
      { q: "You're tired. You ___ go to bed.", a: ["should"] },
      { q: "You ___ eat sweets every day.", a: ["shouldn't"] },
      { q: "You ___ cross the road here. It's dangerous!", a: ["mustn't"] },
      { q: "It's cold. You ___ wear a coat.", a: ["should"] },
      { q: "You ___ talk in the exam!", a: ["mustn't"] },
    ] },
    { k: 5, topic: "Use of English · Advice", type: "match", title: "Match the problems and the advice.", help: "[[Une los problemas con los consejos.]]", pairs: [
      ["I'm tired.", "You should go to bed early."],
      ["I've got a headache.", "You shouldn't look at your phone."],
      ["I'm hungry.", "You should eat some fruit."],
      ["I've got an exam tomorrow.", "You should study tonight."]
    ]},
    { k: 6, topic: "Reading", type: "choice", title: "Read the text. Are the sentences true or false?", help: "[[Lee el texto. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "Robo-Max does the housework.", o: ["True", "False"], a: 0 },
      { q: "Only ten families have got one.", o: ["True", "False"], a: 1 },
      { q: "Robo-Max can do the cooking.", o: ["True", "False"], a: 0 },
      { q: "You should leave it in the garden when it rains.", o: ["True", "False"], a: 1 },
      { q: "All parents think children don't have to help.", o: ["True", "False"], a: 1 }
    ]},
    { k: 7, topic: "Reading", type: "choice", title: "Read the text again. Choose the correct answer.", help: "[[Vuelve a leer el texto. Elige la respuesta correcta.]]", items: [
      { q: "What year is it in the text?", o: ["2026", "2060", "2600"], a: 1 },
      { q: "How long does dinner take?", o: ["Ten minutes", "An hour", "Two minutes"], a: 0 },
      { q: "What mustn't you give Robo-Max?", o: ["Pasta", "Water", "Clothes"], a: 1 }
    ]},
    { k: 8, topic: "Listening", type: "choice", title: "Listen. Choose the correct answer.", help: "[[Escucha. Elige la respuesta correcta.]]", items: [
      { q: "What does Ben have to do every morning?", o: ["Make his bed", "Do the shopping", "Cook"], a: 0 },
      { q: "Who does the washing-up?", o: ["Ben", "His mum", "His dad"], a: 2 },
      { q: "When mustn't he use his tablet?", o: ["After nine", "Before school", "At lunch"], a: 0 },
      { q: "What should he do in bed?", o: ["Play games", "Read a book", "Watch TV"], a: 1 }
    ]},
    { k: 9, topic: "Listening", type: "choice", title: "Listen again. Are the sentences true or false?", help: "[[Vuelve a escuchar. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "Ben has to set the table for dinner.", o: ["True", "False"], a: 0 },
      { q: "Ben has to do the shopping.", o: ["True", "False"], a: 1 },
      { q: "Ben thinks the rule is fair.", o: ["True", "False"], a: 0 }
    ]},
    { k: 10, topic: "Writing", type: "write", title: "Write about housework at your house.", help: "[[Escribe sobre las tareas de casa en tu casa.]] Use: have to, don't have to, should.", items: [
      { img: "2705", q: "I have to ___", free: true },
      { img: "274C", q: "I don't have to ___", free: true },
      { img: "1F46A", q: "My ___ has to ___", free: true },
      { img: "1F4A1", q: "I think we should ___", free: true }
    ]},
    { k: 11, topic: "Write it! · have to", type: "write", title: "Make questions. Write the whole question.", help: "[[Haz preguntas. Escribe la pregunta entera.]] Do / Does … have to … ?", items: [
      { q: "You have to wear a uniform. → ___", a: ["Do you have to wear a uniform?"] },
      { q: "He has to make his bed. → ___", a: ["Does he have to make his bed?"] },
      { q: "They have to do the washing-up. → ___", a: ["Do they have to do the washing-up?"] },
      { q: "She has to walk the dog. → ___", a: ["Does she have to walk the dog?"] },
      { q: "We have to tidy our room. → ___", a: ["Do we have to tidy our room?"] },
    ] },
    { k: 12, topic: "Write it! · have to · should · mustn't", type: "write", title: "Find the mistake. Write the sentence again.", help: "[[Encuentra el error. Vuelve a escribir la frase bien.]] There is one mistake in each sentence.", items: [
      { q: "She have to set the table. → ___", a: ["She has to set the table."], say: false },
      { q: "You should to drink more water. → ___", a: ["You should drink more water."], say: false },
      { q: "We doesn't have to get up early. → ___", a: ["We don't have to get up early."], say: false },
      { q: "He mustn't to use his phone in class. → ___", a: ["He mustn't use his phone in class."], say: false },
      { q: "Do you has to do the shopping? → ___", a: ["Do you have to do the shopping?"], say: false },
    ] },
    { k: 13, topic: "Write it! · have to · should · mustn't", type: "write", title: "Write the sentences in English.", help: "[[Escribe las frases en inglés.]]", items: [
      { q: "Tengo que hacer la cama. → ___", a: ["I have to make my bed.","I have to make the bed."], say: false },
      { q: "No tienes que lavar los platos. → ___", a: ["You don't have to do the washing-up.","You don't have to wash the dishes.","You don't have to do the dishes."], say: false },
      { q: "Deberías ordenar tu habitación. → ___", a: ["You should tidy your room.","You should tidy up your room."], say: false },
      { q: "No debes tocar el portátil. → ___", a: ["You mustn't touch the laptop."], say: false },
      { q: "Mi hermano tiene que poner la mesa. → ___", a: ["My brother has to set the table.","My brother has to lay the table."], say: false },
    ] },
  ]
}
// ───────────────────────────── UNIT 8 ─────────────────────────────
,{
  id: "u8", title: "Unit 8 · Sport",
  theory: [
    { at: 0, title: "Words: sports", img: "1F3C5",
      rule: "**play** + ball games · **go** + -ing · **do** + other activities [[play + juegos de pelota · go + -ing · do + otras actividades]]",
      cards: [
        { img: "26BD", en: "play football", es: "jugar a fútbol" }, { img: "1F3C0", en: "play basketball", es: "jugar a baloncesto" },
        { img: "1F3BE", en: "play tennis", es: "jugar a tenis" }, { img: "1F3D0", en: "play volleyball", es: "jugar a voleibol" },
        { img: "1F3CA", en: "go swimming", es: "ir a nadar" }, { img: "26F7", en: "go skiing", es: "ir a esquiar" },
        { img: "1F3C4", en: "go surfing", es: "hacer surf" }, { img: "1F6B4", en: "go cycling", es: "ir en bici" },
        { img: "1F94B", en: "do karate", es: "hacer kárate" }, { img: "1F938", en: "do gymnastics", es: "hacer gimnasia" }
      ]
    },
    { at: 4, title: "Past continuous", img: "1F3AC",
      rule: "We use the past continuous for an action **in progress** at a time in the past. [[Usamos el pasado continuo para una acción en progreso en un momento del pasado.]]",
      table: { head: ["", "✓", "✗", "?"], rows: [
        ["I / he / she / it", "I **was** play**ing**.", "He **wasn't** playing.", "**Was** she playing?"],
        ["you / we / they", "They **were** runn**ing**.", "We **weren't** running.", "**Were** you running?"]
      ]},
      examples: [ "At 5 o'clock yesterday **I was playing** football.", "What were you doing at 9 last night? — **I was watching** TV." ]
    },
    { at: 7, title: "when and while", img: "26A1",
      rule: "Long action (past continuous) + short action (past simple). [[Acción larga (pasado continuo) + acción corta (pasado simple).]]",
      table: { head: ["", "Example"], rows: [
        ["**when** + short action", "I was running **when** I **fell**."],
        ["**while** + long action", "**While** I **was running**, I fell."]
      ]},
      rule2: "Telling a story: **At first… · Then… · After two minutes… · Finally…** [[Para contar una historia: Al principio… Luego… Después de… Al final…]]"
    },
    { at: 10, title: "Reading: The race", img: "1F4D6", reading: true,
      text: [
        { img: "1F3C3", p: "Last year Laura ran in the 400 metres at her school's sports day. At first she was running very well. She was in second place." },
        { img: "1F915", p: "Then, while she was running round the last corner, she felt a pain in her leg. She fell on the track." },
        { img: "1F44F", p: "All the other runners passed her. The crowd was very quiet. But Laura didn't give up. She got up and started to walk." },
        { img: "1F46B", p: "While she was walking slowly to the finish line, her friend Nico ran onto the track and helped her." },
        { img: "1F3C5", p: "Finally, they crossed the line together. Everybody was clapping and cheering. Laura didn't win, but she was the hero of the day." }
      ]
    },
    { at: 12, title: "Listening: How do you feel about sport?", img: "1F3A7", listen: true,
      text: [
        { v: "bf_lily:kid", p: "Hi, I'm Gemma. I don't really like sport. I think running is boring. But I love dancing. Is that a sport?" },
        { v: "bm_fable:kid", p: "I'm Andy and I love football! I play three times a week. Last Saturday we were winning two–nil when it started to rain. In the end we won three–one." },
        { v: "bf_alice:kid", p: "My name's Paula. I go swimming every morning before school. I'm not very competitive. I just like being in the water. It's relaxing." }
      ]
    },
    { at: 14, title: "Writing: A sports story", voice: "teen_boy", img: "1F4DD", reading: true,
      rule: "Read the model. Then write a short story about a sports moment. [[Lee el modelo. Luego escribe una historia corta sobre un momento deportivo.]]",
      text: [ { img: "1F3C0", p: "Last month I was playing basketball with my team. At first we were losing. Then, while the other team was talking, I scored three points! Finally, we won. I was really happy." } ]
    },
    { at: 15, title: "Write it!", img: "270F", rule: "Now you write. Write the whole answer and check your spelling! [[Ahora escribes tú. Escribe la respuesta entera y revisa la ortografía.]]" },
    { at: 18, title: "Speaking", img: "1F4AC",
      rule: "Talk about sport and the past. [[Habla de deporte y del pasado.]]",
      examples: [ "What sports do you play?", "How do you feel about sport?", "What were you doing at 8 o'clock yesterday evening?", "Tell me about a great match you watched.", "Which sports are dangerous? Why?" ],
      careful: [ "Useful: I love / don't like… because it's fun / boring / difficult · I was …ing when…" ]
    }
  ],
  ex: [
    { k: 0, topic: "Use of English · play, go or do?", type: "choice", title: "Choose the correct word.", help: "[[Elige la palabra correcta.]]", items: [
      { img: "1F3BE", q: "I ___ tennis on Fridays.", o: ["play", "go", "do"], a: 0 },
      { img: "1F3CA", q: "We ___ swimming in the summer.", o: ["play", "go", "do"], a: 1 },
      { img: "1F94B", q: "She ___ karate.", o: ["plays", "goes", "does"], a: 2 },
      { img: "26F7", q: "They ___ skiing in the mountains.", o: ["play", "go", "do"], a: 1 },
      { img: "1F3C0", q: "He ___ basketball at school.", o: ["plays", "goes", "does"], a: 0 }
    ]},
    { k: "w0", topic: "Use of English · play, go or do?", type: "write", title: "Now write play, go or do.", help: "[[Ahora escribe play, go o do.]] play + ball games · go + -ing · do + karate, judo…", words: ["play", "go", "do"], items: [
      { q: "I ___ football with my friends.", a: ["play"] },
      { q: "We ___ cycling on Sundays.", a: ["go"] },
      { q: "They ___ judo after school.", a: ["do"] },
      { q: "Do you ___ swimming in summer?", a: ["go"] },
      { q: "Let's ___ tennis!", a: ["play"] },
    ] },
    { k: 1, topic: "Use of English · Sports", type: "choice", title: "Look at the picture. Choose the correct word.", help: "[[Mira el dibujo. Elige la palabra correcta.]]", items: [
      { img: "1F3C4", q: "It's ___.", o: ["surfing", "skiing", "cycling"], a: 0 },
      { img: "1F938", q: "It's ___.", o: ["karate", "gymnastics", "swimming"], a: 1 },
      { img: "1F3D0", q: "It's ___.", o: ["tennis", "football", "volleyball"], a: 2 },
      { img: "1F6B4", q: "It's ___.", o: ["cycling", "running", "skiing"], a: 0 }
    ]},
    { k: "w1", topic: "Use of English · Sports", type: "write", title: "Now write the words.", help: "[[Ahora escribe las palabras.]] The letters help you.", items: [
      { img: "1F3CA", q: "It's ___.", a: ["swimming"], h: "s _ _ _ _ _ _ _" },
      { img: "26F7", q: "It's ___.", a: ["skiing"], h: "s _ _ _ _ _" },
      { img: "1F3C0", q: "It's ___.", a: ["basketball"], h: "b _ _ _ _ _ _ _ _ _" },
      { img: "1F94B", q: "It's ___.", a: ["karate"], h: "k _ _ _ _ _" },
      { img: "1F3BE", q: "It's ___.", a: ["tennis"], h: "t _ _ _ _ _" },
    ] },
    { k: 2, topic: "Use of English · Past continuous", type: "choice", title: "Choose the correct words.", help: "[[Elige las palabras correctas.]]", items: [
      { q: "At six o'clock I ___ my homework.", o: ["was doing", "were doing"], a: 0 },
      { q: "They ___ football in the park.", o: ["was playing", "were playing"], a: 1 },
      { q: "She ___ watching TV. She was reading.", o: ["wasn't", "weren't"], a: 0 },
      { q: "___ you sleeping at eleven?", o: ["Was", "Were"], a: 1 },
      { q: "What ___ he doing?", o: ["was", "were"], a: 0 }
    ]},
    { k: "w2", topic: "Use of English · Past continuous", type: "write", title: "Now write was or were.", help: "[[Ahora escribe was o were.]]", words: ["was", "were"], items: [
      { q: "I ___ reading at nine o'clock.", a: ["was"] },
      { q: "We ___ playing tennis.", a: ["were"] },
      { q: "___ she sleeping?", a: ["Was"] },
      { q: "They ___ running in the park.", a: ["were"] },
      { q: "What ___ you doing?", a: ["were"] },
    ] },
    { k: 3, topic: "Use of English · Past continuous", type: "write", title: "Write the past continuous.", help: "[[Escribe el pasado continuo.]] Example: I was reading.", items: [
      { q: "I ___ a book. (read)", a: ["was reading"] },
      { q: "We ___ tennis. (play)", a: ["were playing"] },
      { q: "My dad ___ dinner. (cook)", a: ["was cooking"] },
      { q: "They ___ in the sea. (swim)", a: ["were swimming"] }
    ]},
    { k: 4, topic: "Use of English · when / while", type: "choice", title: "Choose the correct words.", help: "[[Elige las palabras correctas.]]", items: [
      { q: "I was running ___ I fell.", o: ["when", "while"], a: 0 },
      { q: "___ we were playing, it started to rain.", o: ["When", "While"], a: 1 },
      { q: "She was cooking when the phone ___.", o: ["rang", "was ringing"], a: 0 },
      { q: "While he ___ his bike, he saw a fox.", o: ["rode", "was riding"], a: 1 }
    ]},
    { k: "w4", topic: "Use of English · when / while", type: "write", title: "Now write when or while.", help: "[[Ahora escribe when o while.]]", words: ["when", "while"], items: [
      { q: "I was eating ___ my friend called.", a: ["when"] },
      { q: "___ we were swimming, it started to rain.", a: ["While","When"] },
      { q: "He was running ___ he saw a fox.", a: ["when"] },
      { q: "She saw an accident ___ she was cycling.", a: ["while","when"] },
      { q: "We were sleeping ___ the alarm rang.", a: ["when"] },
    ] },
    { k: 5, topic: "Use of English · Telling a story", type: "order", title: "Put the story in order.", help: "[[Ordena la historia.]]", items: [
      { list: ["At first, I was very nervous.", "Then the race started.", "After two minutes, I was in first place.", "Finally, I crossed the line and won!"] }
    ]},
    { k: 6, topic: "Reading", type: "choice", title: "Read the text. Are the sentences true or false?", help: "[[Lee el texto. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "Laura ran in the 100 metres.", o: ["True", "False"], a: 1 },
      { q: "At first she was in second place.", o: ["True", "False"], a: 0 },
      { q: "She fell on the last corner.", o: ["True", "False"], a: 0 },
      { q: "Laura gave up.", o: ["True", "False"], a: 1 },
      { q: "Laura won the race.", o: ["True", "False"], a: 1 }
    ]},
    { k: 7, topic: "Reading", type: "choice", title: "Read the text again. Choose the correct answer.", help: "[[Vuelve a leer el texto. Elige la respuesta correcta.]]", items: [
      { q: "What did Laura feel?", o: ["A pain in her leg", "A pain in her arm", "Very hot"], a: 0 },
      { q: "Who helped her?", o: ["Her teacher", "Her friend Nico", "Her mum"], a: 1 },
      { q: "What was the crowd doing at the end?", o: ["Clapping and cheering", "Leaving", "Sleeping"], a: 0 }
    ]},
    { k: 8, topic: "Listening", type: "choice", title: "Listen. Choose the correct answer.", help: "[[Escucha. Elige la respuesta correcta.]]", items: [
      { q: "What does Gemma think about running?", o: ["It's fun", "It's boring", "It's dangerous"], a: 1 },
      { q: "How often does Andy play football?", o: ["Once a week", "Twice a week", "Three times a week"], a: 2 },
      { q: "What was the final score of Andy's match?", o: ["2–0", "3–1", "1–3"], a: 1 },
      { q: "When does Paula go swimming?", o: ["Every morning", "At the weekend", "After school"], a: 0 }
    ]},
    { k: 9, topic: "Listening", type: "match", title: "Listen again. Match the people and the ideas.", help: "[[Vuelve a escuchar. Une a las personas con las ideas.]]", pairs: [
      ["Gemma", "loves dancing"], ["Andy", "loves football"], ["Paula", "isn't very competitive"]
    ]},
    { k: 10, topic: "Writing", type: "write", title: "Write a short story about a sports moment.", help: "[[Escribe una historia corta sobre un momento deportivo.]] Use: At first, Then, Finally, was …ing when…", items: [
      { img: "1F4C5", q: "Last ___ I was playing ___", free: true },
      { img: "1F610", q: "At first ___", free: true },
      { img: "26A1", q: "Then, while ___", free: true },
      { img: "1F3C6", q: "Finally, ___", free: true }
    ]},
    { k: 11, topic: "Write it! · Past continuous", type: "write", title: "Make questions. Write the whole question.", help: "[[Haz preguntas. Escribe la pregunta entera.]] Was … -ing? Were … -ing?", items: [
      { q: "She was swimming. → ___", a: ["Was she swimming?"] },
      { q: "They were playing volleyball. → ___", a: ["Were they playing volleyball?"] },
      { q: "You were running. → ___", a: ["Were you running?"] },
      { q: "He was doing karate. → ___", a: ["Was he doing karate?"] },
      { q: "We were winning. → ___", a: ["Were we winning?"] },
    ] },
    { k: 12, topic: "Write it! · Sport · past continuous", type: "write", title: "Find the mistake. Write the sentence again.", help: "[[Encuentra el error. Vuelve a escribir la frase bien.]] There is one mistake in each sentence.", items: [
      { q: "I were playing football at five o'clock. → ___", a: ["I was playing football at five o'clock."], say: false },
      { q: "They was skiing in the mountains. → ___", a: ["They were skiing in the mountains."], say: false },
      { q: "She go swimming every Saturday. → ___", a: ["She goes swimming every Saturday."], say: false },
      { q: "He plays karate. → ___", a: ["He does karate."], say: false },
      { q: "While I was cycling, I see a rabbit. → ___", a: ["While I was cycling, I saw a rabbit."], say: false },
    ] },
    { k: 13, topic: "Write it! · Sport · past continuous", type: "write", title: "Write the sentences in English.", help: "[[Escribe las frases en inglés.]]", items: [
      { q: "Estaba jugando al baloncesto. → ___", a: ["I was playing basketball."], say: false },
      { q: "Ellos estaban nadando en el mar. → ___", a: ["They were swimming in the sea."], say: false },
      { q: "¿Qué estabas haciendo? → ___", a: ["What were you doing?"], say: false },
      { q: "Mi hermana hace kárate. → ___", a: ["My sister does karate."], say: false },
      { q: "Me caí cuando estaba corriendo. → ___", a: ["I fell when I was running.","I fell over when I was running.","I fell down when I was running.","I fell while I was running."], say: false },
    ] },
  ]
}

// ───────────────────────────── UNIT 9 ─────────────────────────────
,{
  id: "u9", title: "Unit 9 · Nature and weather",
  theory: [
    { at: 0, title: "Words: nature and weather", img: "1F30D",
      cards: [
        { img: "1F3D6", en: "beach", es: "playa" }, { img: "1F3DC", en: "desert", es: "desierto" },
        { img: "1F332", en: "forest", es: "bosque" }, { img: "1F3DD", en: "island", es: "isla" },
        { img: "1F334", en: "jungle", es: "selva" }, { img: "26F0", en: "mountain", es: "montaña" },
        { img: "1F30A", en: "ocean", es: "océano" }, { img: "1F3DE", en: "river", es: "río" }
      ],
      cards2title: "The weather",
      cards2: [
        { img: "2600", en: "sunny", es: "soleado" }, { img: "1F327", en: "rainy", es: "lluvioso" },
        { img: "2601", en: "cloudy", es: "nublado" }, { img: "1F32C", en: "windy", es: "ventoso" },
        { img: "1F32B", en: "foggy", es: "con niebla" }, { img: "1F976", en: "freezing", es: "helado" }
      ]
    },
    { at: 4, title: "Comparatives: bigger than", img: "2696",
      table: { head: ["Adjective", "Rule", "Comparative"], rows: [
        ["small, cold", "+ **-er**", "small**er** than, cold**er** than"],
        ["big, hot", "double + **-er**", "bi**gg**er, ho**tt**er"],
        ["happy, dry", "y → **-ier**", "happ**ier**, dr**ier**"],
        ["beautiful, dangerous", "**more** + adjective", "**more** beautiful than"],
        ["good, bad, far", "irregular", "**better**, **worse**, **farther**"]
      ]},
      examples: [ "A mountain is **higher than** a hill.", "Lions are **more dangerous than** cats." ]
    },
    { at: 7, title: "Superlatives · can / can't", img: "1F3C6",
      table: { head: ["Adjective", "Superlative"], rows: [
        ["small, cold", "the small**est**, the cold**est**"],
        ["big, hot", "the bi**gg**est, the ho**tt**est"],
        ["happy", "the happ**iest**"],
        ["beautiful", "**the most** beautiful"],
        ["good, bad, far", "**the best**, **the worst**, **the farthest**"]
      ]},
      rule2: "**can / can't** for ability: Cheetahs **can** run very fast. Penguins **can't** fly. **Can** you swim? — Yes, I **can**. / No, I **can't**."
    },
    { at: 10, title: "Reading: Life on the ice", img: "1F4D6", reading: true,
      text: [
        { img: "1F9CA", p: "Antarctica is the coldest place on Earth. It's also the windiest and the driest. Nobody lives there all year." },
        { img: "1F468", p: "But every summer, scientists go there to work. Marco is one of them. He's from Italy and he studies penguins." },
        { img: "1F427", p: "'Penguins can't fly, but they can swim really fast,' says Marco. 'They're better swimmers than many fish!'" },
        { img: "1F976", p: "Life is difficult there. In winter the temperature is often minus sixty degrees. That's colder than a freezer!" },
        { img: "1F305", p: "'It's the most beautiful place I know,' says Marco. 'The ice, the light, the silence… it's amazing.'" }
      ]
    },
    { at: 12, title: "Listening: The weather this weekend", img: "1F3A7", listen: true, cast: { "": "bm_george" },
      text: [
        { p: "Good morning! Here's the weather for this weekend." },
        { p: "In the north, it's going to be cloudy and cold on Saturday, with some rain in the afternoon." },
        { p: "In the south, Saturday will be sunny and warm. It's a great day for the beach!" },
        { p: "On Sunday, it's going to be very windy everywhere, and in the mountains it will be freezing. Take a warm jacket!" }
      ]
    },
    { at: 14, title: "Writing: An amazing place", voice: "teen_girl", img: "1F4DD", reading: true,
      rule: "Read Lina's email. Then write about an amazing place you know. [[Lee el correo de Lina. Luego escribe sobre un lugar increíble que conozcas.]]",
      text: [ { img: "1F3DD", p: "Hi Sam! I'm on holiday in Menorca. It's a beautiful island. The beaches are whiter than in my town and the sea is warmer. Yesterday was the hottest day of the year! Love, Lina" } ]
    },
    { at: 15, title: "Write it!", img: "270F", rule: "Now you write. Write the whole answer and check your spelling! [[Ahora escribes tú. Escribe la respuesta entera y revisa la ortografía.]]" },
    { at: 18, title: "Speaking", img: "1F4AC",
      rule: "Compare places and pay compliments. [[Compara lugares y haz cumplidos.]]",
      examples: [ "Which is more beautiful: the beach or the mountains?", "What's the most amazing place you know?", "What's the weather like today?", "What can you do very well?", "What can't you do?" ],
      careful: [ "Compliments: What a beautiful picture! · I love your shoes! · Well done!" ]
    }
  ],
  ex: [
    { k: 0, topic: "Use of English · Nature", type: "choice", title: "Look at the picture. Choose the correct word.", help: "[[Mira el dibujo. Elige la palabra correcta.]]", items: [
      { img: "1F3DC", q: "It's a ___.", o: ["desert", "forest", "river"], a: 0 },
      { img: "26F0", q: "It's a ___.", o: ["beach", "mountain", "island"], a: 1 },
      { img: "1F3DD", q: "It's an ___.", o: ["ocean", "island", "jungle"], a: 1 },
      { img: "1F332", q: "It's a ___.", o: ["forest", "desert", "beach"], a: 0 },
      { img: "1F30A", q: "It's the ___.", o: ["river", "mountain", "ocean"], a: 2 }
    ]},
    { k: "w0", topic: "Use of English · Nature", type: "write", title: "Now write the words.", help: "[[Ahora escribe las palabras.]] The letters help you.", items: [
      { img: "1F3DD", q: "It's an ___.", a: ["island"], h: "i _ _ _ _ _" },
      { img: "1F332", q: "It's a ___.", a: ["forest"], h: "f _ _ _ _ _" },
      { img: "1F3DC", q: "It's a ___.", a: ["desert"], h: "d _ _ _ _ _" },
      { img: "1F30B", q: "It's a ___.", a: ["volcano"], h: "v _ _ _ _ _ _" },
      { img: "1F3D6", q: "It's a ___.", a: ["beach"], h: "b _ _ _ _" },
    ] },
    { k: 1, topic: "Use of English · Weather", type: "choice", title: "What's the weather like? Choose the correct word.", help: "[[¿Qué tiempo hace? Elige la palabra correcta.]]", items: [
      { img: "2600", q: "It's ___.", o: ["sunny", "rainy", "foggy"], a: 0 },
      { img: "1F327", q: "It's ___.", o: ["windy", "rainy", "sunny"], a: 1 },
      { img: "1F32C", q: "It's ___.", o: ["windy", "cloudy", "hot"], a: 0 },
      { img: "2601", q: "It's ___.", o: ["freezing", "sunny", "cloudy"], a: 2 },
      { img: "1F976", q: "It's ___!", o: ["hot", "freezing", "dry"], a: 1 }
    ]},
    { k: "w1", topic: "Use of English · Weather", type: "write", title: "Now write the words.", help: "[[Ahora escribe las palabras.]] The letters help you.", items: [
      { img: "1F327", q: "It's ___.", a: ["rainy"], h: "r _ _ _ _" },
      { img: "2600", q: "It's ___.", a: ["sunny"], h: "s _ _ _ _" },
      { img: "2601", q: "It's ___.", a: ["cloudy"], h: "c _ _ _ _ _" },
      { img: "1F32C", q: "It's ___.", a: ["windy"], h: "w _ _ _ _" },
      { img: "1F32B", q: "It's ___.", a: ["foggy"], h: "f _ _ _ _" },
    ] },
    { k: 2, topic: "Use of English · Comparatives", type: "write", title: "Write the comparative.", help: "[[Escribe el comparativo.]] Example: small → smaller", items: [
      { q: "cold → ___", a: ["colder"] },
      { q: "big → ___", a: ["bigger"] },
      { q: "happy → ___", a: ["happier"] },
      { q: "good → ___", a: ["better"] },
      { q: "beautiful → ___", a: ["more beautiful"] }
    ]},
    { k: 3, topic: "Use of English · Comparatives", type: "choice", title: "Choose the correct words.", help: "[[Elige las palabras correctas.]]", items: [
      { q: "A mountain is ___ than a hill.", o: ["high", "higher", "highest"], a: 1 },
      { q: "Africa is ___ than Europe.", o: ["big", "bigger", "more big"], a: 1 },
      { q: "Lions are ___ than cats.", o: ["dangerouser", "more dangerous", "most dangerous"], a: 1 },
      { q: "My test was ___ than yours.", o: ["worse", "badder", "more bad"], a: 0 }
    ]},
    { k: "w3", topic: "Use of English · Comparatives", type: "write", title: "Now write the comparative.", help: "[[Ahora escribe el comparativo.]] -er than · more … than · good → better", items: [
      { q: "My bag is ___ than your bag. (heavy)", a: ["heavier"] },
      { q: "A car is ___ than a bike. (fast)", a: ["faster"] },
      { q: "Maths is ___ than art. (difficult)", a: ["more difficult"] },
      { q: "Today is ___ than yesterday. (cold)", a: ["colder"] },
      { q: "This film is ___ than that one. (good)", a: ["better"] },
    ] },
    { k: 4, topic: "Use of English · Superlatives", type: "choice", title: "Choose the correct words.", help: "[[Elige las palabras correctas.]]", items: [
      { q: "Antarctica is ___ place on Earth.", o: ["the coldest", "colder", "the most cold"], a: 0 },
      { q: "It's ___ day of the year!", o: ["the hotest", "the hottest", "hotter"], a: 1 },
      { q: "She's ___ student in the class.", o: ["the best", "the goodest", "better"], a: 0 },
      { q: "It's ___ film I know.", o: ["the most funny", "the funniest", "funnier"], a: 1 },
      { q: "Paris is ___ city in the world.", o: ["the beautifulest", "the most beautiful", "more beautiful"], a: 1 }
    ]},
    { k: "w4", topic: "Use of English · Superlatives", type: "write", title: "Now write the superlative.", help: "[[Ahora escribe el superlativo.]] the -est · the most … · bad → the worst", items: [
      { q: "It's ___ river in the world. (long)", a: ["the longest"] },
      { q: "He's ___ boy in the class. (tall)", a: ["the tallest"] },
      { q: "This is ___ game! (exciting)", a: ["the most exciting"] },
      { q: "Monday is ___ day of the week. (bad)", a: ["the worst"] },
      { q: "She's ___ person I know. (funny)", a: ["the funniest"] },
    ] },
    { k: 5, topic: "Use of English · can / can't", type: "order", title: "Put the words in order to make a sentence.", help: "[[Ordena las palabras para formar una frase.]]", items: [
      { w: "Penguins can't fly" },
      { w: "Can you swim very fast?" },
      { w: "Cheetahs can run faster than horses" },
      { w: "My brother can't ride a bike" }
    ]},
    { k: 6, topic: "Reading", type: "choice", title: "Read the text. Are the sentences true or false?", help: "[[Lee el texto. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "Antarctica is the coldest place on Earth.", o: ["True", "False"], a: 0 },
      { q: "A lot of people live there all year.", o: ["True", "False"], a: 1 },
      { q: "Marco is from Italy.", o: ["True", "False"], a: 0 },
      { q: "Penguins can fly.", o: ["True", "False"], a: 1 },
      { q: "Marco thinks Antarctica is beautiful.", o: ["True", "False"], a: 0 }
    ]},
    { k: 7, topic: "Reading", type: "choice", title: "Read the text again. Choose the correct answer.", help: "[[Vuelve a leer el texto. Elige la respuesta correcta.]]", items: [
      { q: "What does Marco study?", o: ["Fish", "Penguins", "Ice"], a: 1 },
      { q: "When do scientists go there?", o: ["Every summer", "Every winter", "Never"], a: 0 },
      { q: "What is the temperature in winter?", o: ["Minus six", "Minus sixty", "Sixty"], a: 1 }
    ]},
    { k: 8, topic: "Listening", type: "choice", title: "Listen. Choose the correct answer.", help: "[[Escucha. Elige la respuesta correcta.]]", items: [
      { q: "What's the weather like in the north on Saturday?", o: ["Sunny and warm", "Cloudy and cold", "Freezing"], a: 1 },
      { q: "When is it going to rain in the north?", o: ["In the morning", "In the afternoon", "At night"], a: 1 },
      { q: "Where is Saturday good for the beach?", o: ["In the north", "In the south", "In the mountains"], a: 1 },
      { q: "What is Sunday going to be like?", o: ["Very windy", "Very hot", "Foggy"], a: 0 }
    ]},
    { k: 9, topic: "Listening", type: "choice", title: "Listen again. Are the sentences true or false?", help: "[[Vuelve a escuchar. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "It will be freezing in the mountains on Sunday.", o: ["True", "False"], a: 0 },
      { q: "You don't need a jacket on Sunday.", o: ["True", "False"], a: 1 },
      { q: "Saturday in the south will be sunny.", o: ["True", "False"], a: 0 }
    ]},
    { k: 10, topic: "Writing", type: "write", title: "Write about an amazing place.", help: "[[Escribe sobre un lugar increíble.]] Use comparatives and superlatives.", items: [
      { img: "1F4CD", q: "I'm in ___. It's a ___", free: true },
      { img: "2696", q: "It's ___er / more ___ than ___", free: true },
      { img: "2600", q: "The weather is ___", free: true },
      { img: "1F3C6", q: "It's the ___est place I know.", free: true }
    ]},
    { k: 11, topic: "Write it! · Comparatives and superlatives", type: "write", title: "Write the comparative or the superlative.", help: "[[Escribe el comparativo o el superlativo.]] -er / more … than · the -est / the most", items: [
      { q: "The river is ___ than the lake. (long)", a: ["longer"] },
      { q: "July is ___ than March. (hot)", a: ["hotter"] },
      { q: "This is ___ beach in Spain. (beautiful)", a: ["the most beautiful"] },
      { q: "Today is ___ day of the week! (good)", a: ["the best"] },
      { q: "A desert is ___ than a forest. (dry)", a: ["drier"] },
    ] },
    { k: 12, topic: "Write it! · Comparatives · can", type: "write", title: "Find the mistake. Write the sentence again.", help: "[[Encuentra el error. Vuelve a escribir la frase bien.]] There is one mistake in each sentence.", items: [
      { q: "An elephant is more big than a horse. → ___", a: ["An elephant is bigger than a horse."], say: false },
      { q: "It's the most cold day of the year. → ___", a: ["It's the coldest day of the year.","It is the coldest day of the year."], say: false },
      { q: "My brother is taller that me. → ___", a: ["My brother is taller than me."], say: false },
      { q: "Penguins can't flying. → ___", a: ["Penguins can't fly."], say: false },
      { q: "Today is more sunny than yesterday. → ___", a: ["Today is sunnier than yesterday."], say: false },
    ] },
    { k: 13, topic: "Write it! · Nature and weather", type: "write", title: "Write the sentences in English.", help: "[[Escribe las frases en inglés.]]", items: [
      { q: "Hoy hace sol. → ___", a: ["It's sunny today.","It is sunny today.","Today it's sunny.","Today it is sunny."], say: false },
      { q: "El Everest es la montaña más alta del mundo. → ___", a: ["Everest is the highest mountain in the world.","Mount Everest is the highest mountain in the world."], say: false },
      { q: "Mi perro es más pequeño que tu perro. → ___", a: ["My dog is smaller than your dog.","My dog is smaller than yours."], say: false },
      { q: "Está lloviendo. → ___", a: ["It's raining.","It is raining."], say: false },
      { q: "Los osos pueden nadar. → ___", a: ["Bears can swim."], say: false },
    ] },
  ]
}
// ───────────────────────────── UNIT 10 ─────────────────────────────
,{
  id: "u10", title: "Unit 10 · My town and my plans",
  theory: [
    { at: 0, title: "Words: places in a town", img: "1F3D9",
      cards: [
        { img: "1F68F", en: "bus station", es: "estación de autobuses" }, { img: "1F17F", en: "car park", es: "aparcamiento" },
        { img: "1F3E2", en: "shopping mall", es: "centro comercial" }, { img: "1F693", en: "police station", es: "comisaría" },
        { img: "1F3E3", en: "post office", es: "oficina de correos" }, { img: "1F3DF", en: "football stadium", es: "estadio de fútbol" },
        { img: "1F3CA", en: "sports centre", es: "polideportivo" }, { img: "1F3BB", en: "concert hall", es: "sala de conciertos" },
        { img: "1F3DB", en: "museum", es: "museo" }, { img: "1F3F0", en: "castle", es: "castillo" }
      ],
      cards2title: "Two words together",
      cards2: [
        { img: "1F6B8", en: "zebra crossing", es: "paso de cebra" }, { img: "1F6B2", en: "cycle lane", es: "carril bici" },
        { img: "1F5D1", en: "litter bin", es: "papelera" }, { img: "1F465", en: "youth club", es: "club juvenil" }
      ]
    },
    { at: 3, title: "be going to", img: "1F5D3",
      rule: "**be going to** + verb for **plans and intentions**. [[be going to + verbo para planes e intenciones.]]",
      table: { head: ["", "✓", "✗", "?"], rows: [
        ["I", "I'**m going to** play.", "I'm **not going to** play.", "**Am** I **going to** play?"],
        ["he / she / it", "She'**s going to** play.", "She **isn't going to** play.", "**Is** she **going to** play?"],
        ["you / we / they", "They'**re going to** play.", "They **aren't going to** play.", "**Are** they **going to** play?"]
      ]},
      examples: [ "What are you going to do this summer? — I'm **going to** learn to surf." ]
    },
    { at: 6, title: "Arrangements · Adverbs", img: "1F4C6",
      rule: "Present continuous for **fixed plans with a day or time**: I'**m meeting** Jack on Saturday at five. [[Presente continuo para planes fijos con día u hora.]]",
      table: { head: ["Adjective", "Adverb"], rows: [
        ["quick", "quick**ly**"], ["slow", "slow**ly**"], ["easy", "eas**ily**"], ["careful", "careful**ly**"],
        ["**fast**", "**fast**"], ["**good**", "**well**"]
      ]},
      careful: [ "He plays tennis **well** (not: He plays well tennis)." ]
    },
    { at: 9, title: "Reading: A new town", voice: "teen_girl", img: "1F4D6", reading: true,
      text: [
        { img: "1F467", p: "Hi, I'm Alice! Big news: in two months we're going to move to Edinburgh, in Scotland. My mum has got a new job there." },
        { img: "1F3F0", p: "Edinburgh has got a famous castle on a hill. I'm going to visit it in the first week. There are lots of museums too." },
        { img: "1F327", p: "People say it's quite rainy and windy there, so I'm going to buy a really good raincoat!" },
        { img: "1F3EB", p: "I'm going to go to a new school. I'm a bit nervous, but my mum says I make friends easily." },
        { img: "1F4BB", p: "Don't worry, I'm not going to stop writing my blog. I'm going to tell you everything about my new life!" }
      ]
    },
    { at: 11, title: "Listening: Are you free on Saturday?", img: "1F3A7", listen: true, cast: { "Tom": "bm_fable:kid", "Annie": "bf_lily:kid" },
      text: [
        { p: "Tom: Hi Annie! Would you like to go to the cinema with me on Saturday?" },
        { p: "Annie: I'm sorry, I can't. I'm visiting my grandparents on Saturday." },
        { p: "Tom: Oh. What about Sunday?" },
        { p: "Annie: On Sunday morning I'm playing in a tennis match. But I'm free in the afternoon." },
        { p: "Tom: Great! There's a new pizza restaurant next to the sports centre. Shall we have lunch there first?" },
        { p: "Annie: I'd love to. Let's meet at the bus station at one o'clock." }
      ]
    },
    { at: 13, title: "Writing: My plans", voice: "teen_boy", img: "1F4DD", reading: true,
      rule: "Read Emily's email. Then write about your plans. [[Lee el correo de Emily. Luego escribe sobre tus planes.]]",
      text: [ { img: "1F4E7", p: "Hi Luke! Guess what? This summer we're going to Sydney, Australia! I'm going to learn to surf and we're going to visit the famous Opera House. On Saturday I'm buying a new swimsuit. Write soon! Emily" } ]
    },
    { at: 14, title: "Write it!", img: "270F", rule: "Now you write. Write the whole answer and check your spelling! [[Ahora escribes tú. Escribe la respuesta entera y revisa la ortografía.]]" },
    { at: 17, title: "Speaking", img: "1F4AC",
      rule: "Invite Sergi and make arrangements. Talk about your plans. [[Invita a Sergi y queda con él. Habla de tus planes.]]",
      examples: [ "Would you like to play football on Saturday?", "What are you doing this weekend?", "What are you going to do this summer?", "What places are there in your town?", "What is your town missing?" ],
      careful: [ "Useful: I'd love to! · Sorry, I can't. I'm busy. · Let's meet at…" ]
    }
  ],
  ex: [
    { k: 0, topic: "Use of English · Places in a town", type: "choice", title: "Where do you go? Choose the correct place.", help: "[[¿Adónde vas? Elige el lugar correcto.]]", items: [
      { img: "26BD", q: "To watch a football match, you go to the ___.", o: ["football stadium", "post office", "museum"], a: 0 },
      { img: "2709", q: "To send a letter, you go to the ___.", o: ["car park", "post office", "concert hall"], a: 1 },
      { img: "1F68C", q: "To catch a bus, you go to the ___.", o: ["bus station", "sports centre", "castle"], a: 0 },
      { img: "1F6CD", q: "To buy clothes, you go to the ___.", o: ["police station", "shopping mall", "museum"], a: 1 },
      { img: "1F3BB", q: "To listen to music, you go to the ___.", o: ["car park", "post office", "concert hall"], a: 2 }
    ]},
    { k: "w0", topic: "Use of English · Places in a town", type: "write", title: "Now write the words.", help: "[[Ahora escribe las palabras.]] The letters help you.", items: [
      { img: "1F3E5", q: "Doctors work at the ___.", a: ["hospital"], h: "h _ _ _ _ _ _ _" },
      { img: "1F3E6", q: "I get money at the ___.", a: ["bank"], h: "b _ _ _" },
      { img: "1F3DB", q: "We see old things at the ___.", a: ["museum"], h: "m _ _ _ _ _" },
      { img: "1F689", q: "I catch a train at the ___.", a: ["station"], h: "s _ _ _ _ _ _" },
      { img: "1F3EB", q: "Children learn at ___.", a: ["school"], h: "s _ _ _ _ _" },
    ] },
    { k: 1, topic: "Use of English · Two words together", type: "match", title: "Match the words to make a new word.", help: "[[Une las palabras para formar una palabra nueva.]]", pairs: [
      ["zebra", "crossing"], ["cycle", "lane"], ["litter", "bin"], ["youth", "club"], ["car", "park"]
    ]},
    { k: 2, topic: "Use of English · be going to", type: "choice", title: "Choose the correct words.", help: "[[Elige las palabras correctas.]]", items: [
      { q: "I ___ going to learn to surf.", o: ["am", "is", "are"], a: 0 },
      { q: "We ___ going to visit the castle.", o: ["am", "is", "are"], a: 2 },
      { q: "She ___ going to buy a raincoat.", o: ["am", "is", "are"], a: 1 },
      { q: "They aren't going to ___ TV tonight.", o: ["watch", "watching", "watches"], a: 0 },
      { q: "___ you going to play tennis?", o: ["Is", "Are", "Do"], a: 1 }
    ]},
    { k: "w2", topic: "Use of English · be going to", type: "write", title: "Now write am, is or are.", help: "[[Ahora escribe am, is o are.]]", words: ["am", "is", "are"], items: [
      { q: "I ___ going to visit Rome.", a: ["am"] },
      { q: "My dad ___ going to buy a car.", a: ["is"] },
      { q: "They ___ going to play chess.", a: ["are"] },
      { q: "___ she going to come to the party?", a: ["Is"] },
      { q: "We ___ going to have a picnic.", a: ["are"] },
    ] },
    { k: 3, topic: "Use of English · be going to", type: "order", title: "Put the words in order to make a sentence.", help: "[[Ordena las palabras para formar una frase.]]", items: [
      { w: "I'm going to visit my grandparents" },
      { w: "What are you going to do this summer?" },
      { w: "We aren't going to watch TV tonight" },
      { w: "She's going to buy a new bike" }
    ]},
    { k: 4, topic: "Use of English · Adverbs", type: "choice", title: "Choose the correct word.", help: "[[Elige la palabra correcta.]]", items: [
      { q: "He drives very ___.", o: ["slow", "slowly"], a: 1 },
      { q: "She's a ___ runner.", o: ["quick", "quickly"], a: 0 },
      { q: "You play the guitar really ___!", o: ["good", "well"], a: 1 },
      { q: "Cross the road ___.", o: ["careful", "carefully"], a: 1 },
      { q: "I can do this ___. It's not difficult.", o: ["easy", "easily"], a: 1 }
    ]},
    { k: "w4", topic: "Use of English · Adverbs", type: "write", title: "Now write the adverb.", help: "[[Ahora escribe el adverbio.]] quick → quickly · good → well", items: [
      { q: "She sings ___. (beautiful)", a: ["beautifully"] },
      { q: "Please talk ___. (quiet)", a: ["quietly"] },
      { q: "He plays football very ___. (good)", a: ["well"] },
      { q: "The tortoise walks ___. (slow)", a: ["slowly"] },
      { q: "I finished my homework ___. (quick)", a: ["quickly"] },
    ] },
    { k: 5, topic: "Use of English · Arrangements", type: "match", title: "Match the invitations and the answers.", help: "[[Une las invitaciones con las respuestas.]]", pairs: [
      ["Would you like to come to the cinema?", "I'd love to!"],
      ["Do you want to play tennis on Sunday?", "Sorry, I can't. I'm busy."],
      ["What are you doing on Saturday?", "I'm meeting my cousins."],
      ["Where shall we meet?", "Let's meet at the bus station."]
    ]},
    { k: 6, topic: "Reading", type: "choice", title: "Read the text. Are the sentences true or false?", help: "[[Lee el texto. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "Alice is going to move to Edinburgh.", o: ["True", "False"], a: 0 },
      { q: "Her dad has got a new job.", o: ["True", "False"], a: 1 },
      { q: "There's a castle on a hill.", o: ["True", "False"], a: 0 },
      { q: "Alice isn't nervous about her new school.", o: ["True", "False"], a: 1 },
      { q: "She's going to stop writing her blog.", o: ["True", "False"], a: 1 }
    ]},
    { k: 7, topic: "Reading", type: "choice", title: "Read the text again. Choose the correct answer.", help: "[[Vuelve a leer el texto. Elige la respuesta correcta.]]", items: [
      { q: "When are they going to move?", o: ["In two weeks", "In two months", "Next year"], a: 1 },
      { q: "What is she going to buy?", o: ["A raincoat", "A bike", "A castle"], a: 0 },
      { q: "What is the weather like there?", o: ["Hot and sunny", "Rainy and windy", "Always freezing"], a: 1 }
    ]},
    { k: 8, topic: "Listening", type: "choice", title: "Listen. Choose the correct answer.", help: "[[Escucha. Elige la respuesta correcta.]]", items: [
      { q: "What is Annie doing on Saturday?", o: ["Going to the cinema", "Visiting her grandparents", "Playing tennis"], a: 1 },
      { q: "When is Annie's tennis match?", o: ["Sunday morning", "Sunday afternoon", "Saturday"], a: 0 },
      { q: "Where is the new restaurant?", o: ["Next to the cinema", "Next to the sports centre", "At the bus station"], a: 1 },
      { q: "What time are they meeting?", o: ["At one o'clock", "At three o'clock", "At ten o'clock"], a: 0 }
    ]},
    { k: 9, topic: "Listening", type: "choice", title: "Listen again. Are the sentences true or false?", help: "[[Vuelve a escuchar. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "Tom invites Annie to the cinema.", o: ["True", "False"], a: 0 },
      { q: "Annie is free on Saturday.", o: ["True", "False"], a: 1 },
      { q: "They're going to have lunch first.", o: ["True", "False"], a: 0 }
    ]},
    { k: 10, topic: "Writing", type: "write", title: "Write about your plans.", help: "[[Escribe sobre tus planes.]] Use: be going to and the present continuous.", items: [
      { img: "1F3D6", q: "This summer I'm going to ___", free: true },
      { img: "1F465", q: "With my family we're going to ___", free: true },
      { img: "1F4C5", q: "On Saturday I'm ___", free: true },
      { img: "1F6AB", q: "I'm not going to ___", free: true }
    ]},
    { k: 11, topic: "Write it! · be going to · adverbs", type: "write", title: "Find the mistake. Write the sentence again.", help: "[[Encuentra el error. Vuelve a escribir la frase bien.]] There is one mistake in each sentence.", items: [
      { q: "I'm going to visiting the museum. → ___", a: ["I'm going to visit the museum."], say: false },
      { q: "She going to buy a new bike. → ___", a: ["She's going to buy a new bike.","She is going to buy a new bike."], say: false },
      { q: "He drives very careful. → ___", a: ["He drives very carefully."], say: false },
      { q: "We are go to the cinema tomorrow. → ___", a: ["We are going to the cinema tomorrow.","We're going to the cinema tomorrow."], say: false },
      { q: "You speak English very good. → ___", a: ["You speak English very well."], say: false },
    ] },
    { k: 12, topic: "Write it! · My town and my plans", type: "write", title: "Write the sentences in English.", help: "[[Escribe las frases en inglés.]]", items: [
      { q: "Voy a visitar a mi abuela. → ___", a: ["I'm going to visit my grandma.","I'm going to visit my grandmother.","I'm going to visit my granny."], say: false },
      { q: "¿Vas a jugar al tenis el sábado? → ___", a: ["Are you going to play tennis on Saturday?"], say: false },
      { q: "No vamos a ver la tele esta noche. → ___", a: ["We aren't going to watch TV tonight.","We're not going to watch TV tonight."], say: false },
      { q: "Ella corre muy rápido. → ___", a: ["She runs very fast.","She runs very quickly."], say: false },
      { q: "La estación de autobuses está cerca del museo. → ___", a: ["The bus station is near the museum.","The bus station is close to the museum."], say: false },
    ] },
    { k: 13, topic: "Write it! · be going to · plans", type: "write", title: "Make sentences with these words.", help: "[[Haz frases con estas palabras. Añade las palabras que faltan.]]", items: [
      { q: "I / be going to / learn / to swim → ___", a: ["I'm going to learn to swim."], say: false },
      { q: "she / be going to / buy / a new phone → ___", a: ["She's going to buy a new phone.","She is going to buy a new phone."], say: false },
      { q: "we / meet / at the shopping mall / on Saturday → ___", a: ["We're meeting at the shopping mall on Saturday.","On Saturday we're meeting at the shopping mall."], say: false },
      { q: "they / not / be going to / take / the bus → ___", a: ["They aren't going to take the bus.","They're not going to take the bus."], say: false },
      { q: "he / sing / beautiful → ___", a: ["He sings beautifully."], say: false },
    ] },
  ]
}
// ───────────────────────────── UNIT 11 ─────────────────────────────
,{
  id: "u11", title: "Unit 11 · The body and the future",
  theory: [
    { at: 0, title: "Words: the body", img: "1F9CD",
      cards: [
        { img: "1F5E3", en: "head", es: "cabeza" }, { img: "1F441", en: "eye", es: "ojo" },
        { img: "1F442", en: "ear", es: "oreja" }, { img: "1F443", en: "nose", es: "nariz" },
        { img: "1F444", en: "mouth", es: "boca" }, { img: "1F9B7", en: "tooth / teeth", es: "diente / dientes" },
        { img: "1F4AA", en: "arm", es: "brazo" }, { img: "270B", en: "hand", es: "mano" },
        { img: "1F9B5", en: "leg", es: "pierna" }, { img: "1F9B6", en: "foot / feet", es: "pie / pies" },
        { img: "1F9B4", en: "bone", es: "hueso" }, { img: "1FAC0", en: "heart", es: "corazón" }
      ],
      rule2: "Problems: I've got a **headache**, a **stomach ache**, a **toothache**. My knee **hurts**. [[Problemas: me duele la cabeza, la barriga, una muela. Me duele la rodilla.]]"
    },
    { at: 4, title: "will / won't", img: "1F52E",
      rule: "**will / won't** + verb to say what we think about the **future**. [[will / won't + verbo para decir lo que pensamos del futuro.]]",
      table: { head: ["✓", "✗", "?"], rows: [
        ["People **will** be taller.", "People **won't** be shorter.", "**Will** people be taller?"],
        ["I think it**'ll** rain.", "It **won't** be sunny.", "**Will** it rain? — Yes, it **will**. / No, it **won't**."]
      ]},
      careful: [ "Same form for everybody: he **will** (not: he wills). No do/does." ]
    },
    { at: 7, title: "If… will… · when / as soon as", img: "1F500",
      table: { head: ["If + present", "will / won't + verb"], rows: [
        ["**If** it **rains**,", "we**'ll stay** at home."],
        ["**If** you **eat** all that cake,", "you**'ll feel** ill."],
        ["**If** I **don't study**,", "I **won't pass** the test."]
      ]},
      rule2: "**if** = maybe it happens. **when / as soon as** = I'm sure it happens. **When** I get home, I'll call you. [[if = quizás pasa; when / as soon as = seguro que pasa.]]",
      careful: [ "After **if / when / as soon as**: present, not will. If it **rains** (not: if it will rain)." ]
    },
    { at: 10, title: "Reading: Bodies in the year 3000", img: "1F4D6", reading: true,
      text: [
        { img: "1F52E", p: "What will people look like in the year 3000? Some scientists have got interesting ideas." },
        { img: "1F4CF", p: "People will probably be taller, because we eat better food than in the past." },
        { img: "1F4F1", p: "We use our phones all day, so our thumbs will be longer and stronger. But our eyes will get worse." },
        { img: "1F6CB", p: "We don't walk much any more. If we don't do exercise, our legs and our muscles will be weaker." },
        { img: "1F914", p: "Will all this really happen? Nobody knows. But one thing is sure: if we look after our bodies, we'll feel better today!" }
      ]
    },
    { at: 12, title: "Listening: At the doctor's", img: "1F3A7", listen: true, cast: { "Doctor": "bf_isabella", "Sam": "bm_fable:kid" },
      text: [
        { p: "Doctor: Hello, Sam. What's the matter?" },
        { p: "Sam: My ankle hurts. I fell while I was playing football yesterday." },
        { p: "Doctor: Let's see. Does it hurt here?" },
        { p: "Sam: Ow! Yes, it does." },
        { p: "Doctor: It isn't broken. But you mustn't play football for two weeks. If you rest, it will be fine." },
        { p: "Sam: Two weeks? Poor me! We've got a big match on Saturday." },
        { p: "Doctor: I'm sorry to hear that. But if you play, it will get worse." }
      ]
    },
    { at: 14, title: "Writing: A phone message", img: "1F4DD", reading: true,
      rule: "Read the message. Then write one. Say who called, what they want and the number. [[Lee el mensaje. Luego escribe uno. Di quién llamó, qué quiere y el número.]]",
      text: [ { img: "1F4DE", p: "Message for: Mum. From: Aunt Laura. Message: She can't come to dinner on Friday because she's got a bad cold. Please call her back. Number: 655 123 456." } ]
    },
    { at: 15, title: "Write it!", img: "270F", rule: "Now you write. Write the whole answer and check your spelling! [[Ahora escribes tú. Escribe la respuesta entera y revisa la ortografía.]]" },
    { at: 18, title: "Speaking", img: "1F4AC",
      rule: "Role play at the doctor's. Then make predictions. [[Juego de rol en el médico. Luego haz predicciones.]]",
      examples: [ "What's the matter?", "Does it hurt?", "What will you do if it rains on Saturday?", "Will people live on Mars in 2100?", "What will you be like when you're thirty?" ],
      careful: [ "Sympathising: Poor you! · That's a shame. · I'm sorry to hear that." ]
    }
  ],
  ex: [
    { k: 0, topic: "Use of English · The body", type: "choice", title: "Look at the picture. Choose the correct word.", help: "[[Mira el dibujo. Elige la palabra correcta.]]", items: [
      { img: "1F442", q: "It's an ___.", o: ["eye", "ear", "arm"], a: 1 },
      { img: "1F9B6", q: "It's a ___.", o: ["foot", "hand", "leg"], a: 0 },
      { img: "1F9B7", q: "It's a ___.", o: ["tooth", "bone", "nose"], a: 0 },
      { img: "270B", q: "It's a ___.", o: ["foot", "hand", "head"], a: 1 },
      { img: "1F441", q: "It's an ___.", o: ["ear", "arm", "eye"], a: 2 }
    ]},
    { k: "w0", topic: "Use of English · The body", type: "write", title: "Now write the words.", help: "[[Ahora escribe las palabras.]] The letters help you.", items: [
      { img: "1F443", q: "It's a ___.", a: ["nose"], h: "n _ _ _" },
      { img: "1F444", q: "It's a ___.", a: ["mouth"], h: "m _ _ _ _" },
      { img: "1F9B5", q: "It's a ___.", a: ["leg"], h: "l _ _" },
      { img: "1F4AA", q: "It's an ___.", a: ["arm"], h: "a _ _" },
      { img: "1F9E0", q: "It's a ___.", a: ["brain"], h: "b _ _ _ _" },
    ] },
    { k: 1, topic: "Use of English · What's the matter?", type: "choice", title: "Choose the correct word.", help: "[[Elige la palabra correcta.]]", items: [
      { q: "I ate too much. I've got a ___.", o: ["stomach ache", "headache", "toothache"], a: 0 },
      { q: "I can't eat. I've got a ___.", o: ["backache", "toothache", "earache"], a: 1 },
      { q: "The music was too loud. I've got a ___.", o: ["headache", "stomach ache", "toothache"], a: 0 },
      { q: "I fell. My knee ___.", o: ["hurt", "hurts", "hurting"], a: 1 }
    ]},
    { k: "w1", topic: "Use of English · What's the matter?", type: "write", title: "Now write the correct word.", help: "[[Ahora escribe la palabra correcta.]]", words: ["headache", "toothache", "stomach ache", "earache", "hurts"], items: [
      { q: "My tooth hurts. I've got ___.", a: ["toothache","a toothache"] },
      { q: "My head hurts. I've got a ___.", a: ["headache"] },
      { q: "I ate too much pizza. I've got a ___.", a: ["stomach ache","stomachache"] },
      { q: "Ouch! My arm ___.", a: ["hurts"] },
      { q: "I can't hear well. I've got ___.", a: ["earache","an earache"] },
    ] },
    { k: 2, topic: "Use of English · will / won't", type: "choice", title: "Choose the correct word.", help: "[[Elige la palabra correcta.]]", items: [
      { q: "I think it ___ rain tomorrow. Take an umbrella.", o: ["will", "won't"], a: 0 },
      { q: "Don't worry. The test ___ be difficult.", o: ["will", "won't"], a: 1 },
      { q: "In the future, people ___ live on Mars.", o: ["will", "wills"], a: 0 },
      { q: "___ you be at home tonight?", o: ["Will", "Do"], a: 0 }
    ]},
    { k: "w2", topic: "Use of English · will / won't", type: "write", title: "Now write will or won't.", help: "[[Ahora escribe will o won't.]]", words: ["will", "won't"], items: [
      { q: "I'm sure you ___ love this film.", a: ["will"] },
      { q: "It's sunny. It ___ rain today.", a: ["won't"] },
      { q: "In the future, robots ___ help us at home.", a: ["will"] },
      { q: "___ you help me, please?", a: ["Will"] },
      { q: "Don't worry. I ___ forget.", a: ["won't"] },
    ] },
    { k: 3, topic: "Use of English · will / won't", type: "order", title: "Put the words in order to make a sentence.", help: "[[Ordena las palabras para formar una frase.]]", items: [
      { w: "People will be taller in the future" },
      { w: "I think it will be sunny tomorrow" },
      { w: "Will you come to my party?" },
      { w: "We won't have school on Monday" }
    ]},
    { k: 4, topic: "Use of English · If…", type: "choice", title: "Choose the correct words.", help: "[[Elige las palabras correctas.]]", items: [
      { q: "If it ___, we'll stay at home.", o: ["rains", "will rain"], a: 0 },
      { q: "If you eat all that cake, you ___ ill.", o: ["feel", "'ll feel"], a: 1 },
      { q: "If I don't study, I ___ pass the test.", o: ["won't", "don't"], a: 0 },
      { q: "When I ___ home, I'll call you.", o: ["get", "will get"], a: 0 },
      { q: "I'll tell her as soon as I ___ her.", o: ["see", "will see"], a: 0 }
    ]},
    { k: "w4", topic: "Use of English · If…", type: "write", title: "Now write the verb.", help: "[[Ahora escribe el verbo.]] If + present, … will + verb", items: [
      { q: "If you ___ hard, you'll pass. (study)", a: ["study"] },
      { q: "If we're late, the teacher ___ angry. (be)", a: ["will be"] },
      { q: "When I ___ home, I'll have dinner. (get)", a: ["get"] },
      { q: "If it rains, I ___ my umbrella. (take)", a: ["will take"] },
      { q: "As soon as she ___, we'll start. (arrive)", a: ["arrives"] },
    ] },
    { k: 5, topic: "Use of English · If…", type: "match", title: "Match the two parts of the sentences.", help: "[[Une las dos partes de las frases.]]", pairs: [
      ["If it's sunny tomorrow,", "we'll go to the beach."],
      ["If you don't sleep,", "you'll be tired."],
      ["If I find your phone,", "I'll call you."],
      ["If we miss the bus,", "we'll be late."]
    ]},
    { k: 6, topic: "Reading", type: "choice", title: "Read the text. Are the sentences true or false?", help: "[[Lee el texto. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "People will probably be taller.", o: ["True", "False"], a: 0 },
      { q: "Our thumbs will be shorter.", o: ["True", "False"], a: 1 },
      { q: "Our eyes will get better.", o: ["True", "False"], a: 1 },
      { q: "If we don't do exercise, our legs will be weaker.", o: ["True", "False"], a: 0 },
      { q: "Everybody knows this will happen.", o: ["True", "False"], a: 1 }
    ]},
    { k: 7, topic: "Reading", type: "choice", title: "Read the text again. Choose the correct answer.", help: "[[Vuelve a leer el texto. Elige la respuesta correcta.]]", items: [
      { q: "Why will people be taller?", o: ["We eat better food", "We sleep more", "We use phones"], a: 0 },
      { q: "Why will our thumbs be stronger?", o: ["We play football", "We use our phones", "We write a lot"], a: 1 },
      { q: "What will make us feel better today?", o: ["Looking after our bodies", "Using phones", "Eating cake"], a: 0 }
    ]},
    { k: 8, topic: "Listening", type: "choice", title: "Listen. Choose the correct answer.", help: "[[Escucha. Elige la respuesta correcta.]]", items: [
      { q: "What hurts?", o: ["His knee", "His ankle", "His arm"], a: 1 },
      { q: "What was he doing when he fell?", o: ["Playing football", "Running", "Swimming"], a: 0 },
      { q: "How long can't he play?", o: ["Two days", "Two weeks", "Two months"], a: 1 },
      { q: "When is the big match?", o: ["On Saturday", "On Sunday", "Tomorrow"], a: 0 }
    ]},
    { k: 9, topic: "Listening", type: "choice", title: "Listen again. Are the sentences true or false?", help: "[[Vuelve a escuchar. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "His ankle is broken.", o: ["True", "False"], a: 1 },
      { q: "If he rests, it will be fine.", o: ["True", "False"], a: 0 },
      { q: "The doctor says he can play on Saturday.", o: ["True", "False"], a: 1 }
    ]},
    { k: 10, topic: "Writing", type: "write", title: "Write a phone message.", help: "[[Escribe un mensaje telefónico.]] Who is it for? Who called? What do they want?", items: [
      { img: "1F464", q: "Message for: ___", free: true },
      { img: "1F4DE", q: "From: ___", free: true },
      { img: "1F4DD", q: "Message: ___", free: true },
      { img: "1F522", q: "Number: ___", free: true }
    ]},
    { k: 11, topic: "Write it! · will · If … · the body", type: "write", title: "Find the mistake. Write the sentence again.", help: "[[Encuentra el error. Vuelve a escribir la frase bien.]] There is one mistake in each sentence.", items: [
      { q: "I think it will rains tomorrow. → ___", a: ["I think it will rain tomorrow."], say: false },
      { q: "If it will rain, we'll stay at home. → ___", a: ["If it rains, we'll stay at home."], say: false },
      { q: "My foots hurt. → ___", a: ["My feet hurt."], say: false },
      { q: "I'll call you when I will get home. → ___", a: ["I'll call you when I get home."], say: false },
      { q: "People won't to live on Mars. → ___", a: ["People won't live on Mars."], say: false },
    ] },
    { k: 12, topic: "Write it! · The body and the future", type: "write", title: "Write the sentences in English.", help: "[[Escribe las frases en inglés.]]", items: [
      { q: "Me duele la cabeza. → ___", a: ["I've got a headache.","I have a headache.","My head hurts."], say: false },
      { q: "Creo que mañana hará sol. → ___", a: ["I think it will be sunny tomorrow.","I think tomorrow will be sunny.","I think it'll be sunny tomorrow."], say: false },
      { q: "Si estudias, aprobarás el examen. → ___", a: ["If you study, you'll pass the test.","If you study, you'll pass the exam."], say: false },
      { q: "No lo haré. → ___", a: ["I won't do it."], say: false },
      { q: "Tengo dolor de estómago. → ___", a: ["I've got a stomach ache.","I've got stomach ache.","I've got a stomachache.","I have a stomach ache.","I have stomach ache.","I have a stomachache.","My stomach hurts."], say: false },
    ] },
    { k: 13, topic: "Write it! · will · If …", type: "write", title: "Make sentences with these words.", help: "[[Haz frases con estas palabras. Añade las palabras que faltan.]] Use will or won't.", items: [
      { q: "if / it / be / sunny, / we / go / to the beach → ___", a: ["If it's sunny, we'll go to the beach.","If it is sunny, we'll go to the beach.","We'll go to the beach if it's sunny.","We'll go to the beach if it is sunny."], say: false },
      { q: "I / think / robots / do / our homework → ___", a: ["I think robots will do our homework."], say: false },
      { q: "she / not / be / late → ___", a: ["She won't be late."], say: false },
      { q: "when / I / get / home, / I / call / you → ___", a: ["When I get home, I'll call you.","I'll call you when I get home."], say: false },
      { q: "you / feel / better / tomorrow → ___", a: ["You'll feel better tomorrow."], say: false },
    ] },
  ]
}
// ───────────────────────────── UNIT 12 ─────────────────────────────
,{
  id: "u12", title: "Unit 12 · Travel",
  theory: [
    { at: 0, title: "Words: transport and travel", img: "1F30D",
      cards: [
        { img: "1F68C", en: "bus", es: "autobús" }, { img: "1F686", en: "train", es: "tren" },
        { img: "2708", en: "plane", es: "avión" }, { img: "1F6A2", en: "boat", es: "barco" },
        { img: "1F695", en: "taxi", es: "taxi" }, { img: "1F681", en: "helicopter", es: "helicóptero" },
        { img: "1F68A", en: "tram", es: "tranvía" }, { img: "1F3CD", en: "motorbike", es: "moto" },
        { img: "1F6F5", en: "scooter", es: "scooter / vespa" }, { img: "1F687", en: "underground", es: "metro" }
      ],
      rule2: "**catch / miss** the bus · **ride** a bike · **drive** a car · **fly** · **get on / off** the bus, train, plane · **get in / out of** a car, a taxi"
    },
    { at: 4, title: "Present perfect", img: "2714",
      rule: "We use the present perfect for experiences **in your life** (we don't say when). [[Usamos el presente perfecto para experiencias en tu vida (sin decir cuándo).]]",
      table: { head: ["", "✓", "✗", "?"], rows: [
        ["I / you / we / they", "I**'ve visited** Paris.", "I **haven't visited** Paris.", "**Have** you **visited** Paris?"],
        ["he / she / it", "She**'s flown** in a plane.", "She **hasn't flown**.", "**Has** she **flown**?"]
      ]},
      steps: [ "Regular: visit → **visited**, travel → **travelled**", "Irregular: be → **been**, see → **seen**, eat → **eaten**, fly → **flown**, ride → **ridden**, go → **gone**" ]
    },
    { at: 7, title: "ever / never · present perfect or past simple?", img: "2753",
      examples: [ "**Have** you **ever** eaten sushi? — Yes, I **have**. / No, I **haven't**.", "I've **never** been to London." ],
      table: { head: ["Present perfect", "Past simple"], rows: [
        ["No time: I**'ve been** to Italy.", "Finished time: I **went** there **in 2024**."],
        ["**ever, never**", "**yesterday, last year, ago, in 2020**"]
      ]},
      careful: [ "**been** = went and came back. **gone** = went and is still there. She's **gone** to Rome (she's in Rome now)." ]
    },
    { at: 10, title: "Reading: The girl who travels the world", img: "1F4D6", reading: true,
      text: [
        { img: "1F467", p: "Maya is fourteen and she has visited twenty-five countries! Her parents are photographers and they travel for their work." },
        { img: "2708", p: "She has flown in more than fifty planes. She has also travelled on trains, boats and even on a camel in Morocco." },
        { img: "1F35C", p: "She has eaten lots of unusual food. Last year in Thailand she ate a fried spider! 'It wasn't bad,' she says." },
        { img: "1F4BB", p: "Maya has never been to a normal school. She studies online every morning, wherever she is." },
        { img: "1F30F", p: "'I've learned so much about other cultures,' she says. 'But I've never seen snow! That's my next dream.'" }
      ]
    },
    { at: 12, title: "Listening: Have you ever…?", img: "1F3A7", listen: true, cast: { "Leo": "bm_fable:kid", "Grandma": "bf_emma" },
      text: [
        { p: "Leo: Have you ever flown in a helicopter, Grandma?" },
        { p: "Grandma: Yes, I have! I flew in one over New York in 1985. It was amazing." },
        { p: "Leo: Wow! Have you ever ridden a horse?" },
        { p: "Grandma: No, I haven't. I've never liked horses. They're too big!" },
        { p: "Leo: Have you ever been to Japan?" },
        { p: "Grandma: Yes. I went there with Grandpa ten years ago. We ate sushi every day." },
        { p: "Leo: I've never eaten sushi. Can we go to a Japanese restaurant?" }
      ]
    },
    { at: 14, title: "Writing: Someone I admire", voice: "teen_girl", img: "1F4DD", reading: true,
      rule: "Read the model. Then write about someone you admire. [[Lee el modelo. Luego escribe sobre alguien a quien admiras.]]",
      text: [ { img: "1F475", p: "I admire my aunt Clara. She was born in Girona in 1980. She's a doctor and she has worked in many countries. She has helped lots of people. She has never stopped learning. I want to be like her." } ]
    },
    { at: 15, title: "Write it!", img: "270F", rule: "Now you write. Write the whole answer and check your spelling! [[Ahora escribes tú. Escribe la respuesta entera y revisa la ortografía.]]" },
    { at: 18, title: "Speaking", img: "1F4AC",
      rule: "Ask and answer **Have you ever…?** Say more! [[Pregunta y responde Have you ever…? ¡Di más cosas!]]",
      examples: [ "Have you ever flown in a plane?", "Have you ever been to another country?", "Have you ever eaten something strange?", "How do you usually go to school?", "Who do you admire? Why?" ],
      careful: [ "Answer and add a detail: Yes, I have. I went to… last year. It was…" ]
    }
  ],
  ex: [
    { k: 0, topic: "Use of English · Transport", type: "choice", title: "Look at the picture. Choose the correct word.", help: "[[Mira el dibujo. Elige la palabra correcta.]]", items: [
      { img: "1F681", q: "It's a ___.", o: ["plane", "helicopter", "boat"], a: 1 },
      { img: "1F68A", q: "It's a ___.", o: ["tram", "taxi", "bus"], a: 0 },
      { img: "1F3CD", q: "It's a ___.", o: ["scooter", "bike", "motorbike"], a: 2 },
      { img: "1F6A2", q: "It's a ___.", o: ["boat", "train", "plane"], a: 0 },
      { img: "1F687", q: "It's the ___.", o: ["tram", "underground", "bus"], a: 1 }
    ]},
    { k: "w0", topic: "Use of English · Transport", type: "write", title: "Now write the words.", help: "[[Ahora escribe las palabras.]] The letters help you.", items: [
      { img: "1F68C", q: "It's a ___.", a: ["bus"], h: "b _ _" },
      { img: "1F686", q: "It's a ___.", a: ["train"], h: "t _ _ _ _" },
      { img: "2708", q: "It's a ___.", a: ["plane"], h: "p _ _ _ _" },
      { img: "1F695", q: "It's a ___.", a: ["taxi"], h: "t _ _ _" },
      { img: "1F6B2", q: "It's a ___.", a: ["bike"], h: "b _ _ _" },
    ] },
    { k: 1, topic: "Use of English · Travel verbs", type: "choice", title: "Choose the correct word.", help: "[[Elige la palabra correcta.]]", items: [
      { q: "I was late, so I ___ the bus.", o: ["missed", "caught", "rode"], a: 0 },
      { q: "My mum ___ a car to work.", o: ["rides", "drives", "flies"], a: 1 },
      { q: "We ___ the train at the next station.", o: ["get off", "get out of", "ride"], a: 0 },
      { q: "She ___ her bike to school.", o: ["drives", "rides", "catches"], a: 1 },
      { q: "Quick! ___ the taxi!", o: ["Get on", "Get in", "Ride"], a: 1 }
    ]},
    { k: "w1", topic: "Use of English · Travel verbs", type: "write", title: "Now write the correct word.", help: "[[Ahora escribe la palabra correcta.]]", words: ["missed", "caught", "drives", "rides", "get off"], items: [
      { q: "I ___ the train at eight o'clock. I wasn't late.", a: ["caught"] },
      { q: "Oh no! I ___ the bus!", a: ["missed"] },
      { q: "My uncle ___ a taxi. It's his job.", a: ["drives"] },
      { q: "My brother ___ a motorbike.", a: ["rides"] },
      { q: "This is our stop. Let's ___ the bus.", a: ["get off"] },
    ] },
    { k: 2, topic: "Use of English · Past participles", type: "match", title: "Match the verbs and their past participles.", help: "[[Une los verbos con sus participios.]]", pairs: [
      ["be", "been"], ["see", "seen"], ["eat", "eaten"], ["fly", "flown"], ["ride", "ridden"], ["visit", "visited"]
    ]},
    { k: 3, topic: "Use of English · Present perfect", type: "choice", title: "Choose the correct words.", help: "[[Elige las palabras correctas.]]", items: [
      { q: "I ___ visited London.", o: ["have", "has"], a: 0 },
      { q: "She ___ flown in a helicopter.", o: ["have", "has"], a: 1 },
      { q: "We haven't ___ that film.", o: ["saw", "seen", "see"], a: 1 },
      { q: "___ you ever eaten sushi?", o: ["Have", "Has", "Did"], a: 0 },
      { q: "He's never ___ to Japan.", o: ["went", "gone", "been"], a: 2 }
    ]},
    { k: "w3", topic: "Use of English · Present perfect", type: "write", title: "Now write have or has.", help: "[[Ahora escribe have o has.]]", words: ["have", "has"], items: [
      { q: "I ___ seen that film.", a: ["have"] },
      { q: "She ___ been to Paris.", a: ["has"] },
      { q: "We ___ finished our homework.", a: ["have"] },
      { q: "___ you ever flown in a plane?", a: ["Have"] },
      { q: "My dad ___ visited Japan.", a: ["has"] },
    ] },
    { k: 4, topic: "Use of English · Present perfect or past simple?", type: "choice", title: "Choose the correct words.", help: "[[Elige las palabras correctas.]]", items: [
      { q: "I ___ to Italy. It was great!", o: ["have been", "went"], a: 0 },
      { q: "We ___ to Rome in 2024.", o: ["have gone", "went"], a: 1 },
      { q: "___ you ever ridden a horse?", o: ["Have", "Did"], a: 0 },
      { q: "She ___ a spider last year.", o: ["has eaten", "ate"], a: 1 }
    ]},
    { k: "w4", topic: "Use of English · Present perfect or past simple?", type: "write", title: "Now write the verb. Use the present perfect or the past simple.", help: "[[Ahora escribe el verbo. Usa el present perfect o el pasado simple.]] yesterday, last…, in 2022 → past simple · ever, never → present perfect", items: [
      { q: "We ___ the museum yesterday. (visit)", a: ["visited"] },
      { q: "I've never ___ snails. (eat)", a: ["eaten"] },
      { q: "He ___ his bike in 2022. (buy)", a: ["bought"] },
      { q: "Have you ever ___ to London? (be)", a: ["been"] },
      { q: "They ___ a great time last weekend. (have)", a: ["had"] },
    ] },
    { k: 5, topic: "Use of English · Have you ever…?", type: "order", title: "Put the words in order to make a sentence.", help: "[[Ordena las palabras para formar una frase.]]", items: [
      { w: "Have you ever flown in a plane?" },
      { w: "I have never been to London" },
      { w: "She has visited ten countries" },
      { w: "Has he ever eaten sushi?" }
    ]},
    { k: 6, topic: "Reading", type: "choice", title: "Read the text. Are the sentences true or false?", help: "[[Lee el texto. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "Maya has visited twenty-five countries.", o: ["True", "False"], a: 0 },
      { q: "Her parents are doctors.", o: ["True", "False"], a: 1 },
      { q: "She has travelled on a camel.", o: ["True", "False"], a: 0 },
      { q: "She goes to a normal school.", o: ["True", "False"], a: 1 },
      { q: "She has seen snow many times.", o: ["True", "False"], a: 1 }
    ]},
    { k: 7, topic: "Reading", type: "choice", title: "Read the text again. Choose the correct answer.", help: "[[Vuelve a leer el texto. Elige la respuesta correcta.]]", items: [
      { q: "How old is Maya?", o: ["Twelve", "Fourteen", "Twenty-five"], a: 1 },
      { q: "What did she eat in Thailand?", o: ["Sushi", "A fried spider", "Pizza"], a: 1 },
      { q: "When does she study?", o: ["Every morning", "Every evening", "Never"], a: 0 }
    ]},
    { k: 8, topic: "Listening", type: "choice", title: "Listen. Choose the correct answer.", help: "[[Escucha. Elige la respuesta correcta.]]", items: [
      { q: "Where did Grandma fly in a helicopter?", o: ["Over New York", "Over London", "Over Japan"], a: 0 },
      { q: "Has Grandma ever ridden a horse?", o: ["Yes, she has", "No, she hasn't"], a: 1 },
      { q: "When did she go to Japan?", o: ["Last year", "Ten years ago", "In 1985"], a: 1 },
      { q: "What does Leo want to do?", o: ["Fly in a helicopter", "Go to a Japanese restaurant", "Ride a horse"], a: 1 }
    ]},
    { k: 9, topic: "Listening", type: "choice", title: "Listen again. Are the sentences true or false?", help: "[[Vuelve a escuchar. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "Grandma likes horses.", o: ["True", "False"], a: 1 },
      { q: "She went to Japan with Grandpa.", o: ["True", "False"], a: 0 },
      { q: "Leo has eaten sushi before.", o: ["True", "False"], a: 1 }
    ]},
    { k: 10, topic: "Writing", type: "write", title: "Write about someone you admire.", help: "[[Escribe sobre alguien a quien admiras.]] Use the present perfect and the past simple.", items: [
      { img: "2B50", q: "I admire ___", free: true },
      { img: "1F382", q: "He / She was born in ___", free: true },
      { img: "2714", q: "He / She has ___", free: true },
      { img: "2764", q: "I admire him / her because ___", free: true }
    ]},
    { k: 11, topic: "Write it! · Present perfect · travel", type: "write", title: "Find the mistake. Write the sentence again.", help: "[[Encuentra el error. Vuelve a escribir la frase bien.]] There is one mistake in each sentence.", items: [
      { q: "I have went to London. → ___", a: ["I have been to London.","I have gone to London."], say: false },
      { q: "She have never flown in a plane. → ___", a: ["She has never flown in a plane.","She's never flown in a plane."], say: false },
      { q: "Have you ever ate sushi? → ___", a: ["Have you ever eaten sushi?"], say: false },
      { q: "We have visited Paris last year. → ___", a: ["We visited Paris last year."], say: false },
      { q: "He drives his bike to school. → ___", a: ["He rides his bike to school."], say: false },
    ] },
    { k: 12, topic: "Write it! · Travel", type: "write", title: "Write the sentences in English.", help: "[[Escribe las frases en inglés.]]", items: [
      { q: "Nunca he estado en Londres. → ___", a: ["I've never been to London."], say: false },
      { q: "¿Alguna vez has volado en helicóptero? → ___", a: ["Have you ever flown in a helicopter?","Have you ever been in a helicopter?"], say: false },
      { q: "Perdí el autobús. → ___", a: ["I missed the bus."], say: false },
      { q: "Mi padre va al trabajo en coche. → ___", a: ["My dad drives to work.","My father drives to work.","My dad goes to work by car.","My father goes to work by car."], say: false },
      { q: "Hemos visto esa película. → ___", a: ["We've seen that film.","We've seen that movie."], say: false },
    ] },
    { k: 13, topic: "Write it! · Present perfect or past simple?", type: "write", title: "Make sentences with these words.", help: "[[Haz frases con estas palabras. Añade las palabras que faltan.]]", items: [
      { q: "I / never / eat / octopus → ___", a: ["I've never eaten octopus."], say: false },
      { q: "you / ever / be / to Italy? → ___", a: ["Have you ever been to Italy?"], say: false },
      { q: "she / visit / New York / in 2023 → ___", a: ["She visited New York in 2023."], say: false },
      { q: "we / never / travel / by tram → ___", a: ["We've never travelled by tram.","We've never traveled by tram."], say: false },
      { q: "he / catch / the train / yesterday → ___", a: ["He caught the train yesterday."], say: false },
    ] },
  ]
}

];
