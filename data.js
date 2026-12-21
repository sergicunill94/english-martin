// Contingut de la pàgina. Cada sessió nova s'afegeix al principi de SESSIONS.
window.SESSIONS = [
{
  id: "s-2026-12-21", date: "21.12.2026", title: "My things",
  plan: {
    goal: "**Goal:** fix the mistakes from last class, finish Leo's reading, then talk about his things with **have got** and ask for things with **I'd like**. Christmas words at the end.",
    steps: [
      { t: "0–3'", what: "Warm-up chat: “What time do you get up? What time do you go to bed?”" },
      { t: "3–15'", what: "**Let's fix it!** (from Memory): exercises **1** (clocks: past / to, the short hand is the hour), **2** (13th / 30th), **3** (order of the day) and **4** (word order: exercise 9 from last class)." },
      { t: "15–25'", what: "From last class: exercise **5** (his day, with times). Then **Reading: Leo's birthday**: play the audio, he reads aloud. Exercises **6** and **7**." },
      { t: "25–29'", what: "Theory **My things**: point at each card, he repeats. Exercise **8** (choose), then **9** (he writes the same words)." },
      { t: "29–40'", what: "Theory **have got**: the table and the Careful box. Exercises **10** → **11** (have / has: choose, then write), **12** → **13** (haven't / hasn't: choose, then write) and **14**. Then ask him: “Have you got a bike? Has your mum got a car?”" },
      { t: "40–47'", what: "**Reading: Noah's blog**. Exercise **15**, then he writes about himself in exercise **16**." },
      { t: "47–52'", what: "Theory **I like / I'd like**. Exercise **17** (choose), then **18** (write)." },
      { t: "52–60'", what: "**Christmas!** Christmas words + exercise **19** (match game) and **20**: “What would you like for Christmas?” Finish lesson + Merry Christmas!" }
    ],
    notes: [
      "Short on time: skip exercise **7** or **16**, or mark them as **Homework** for the holidays.",
      "Writing exercises **21** and **22** (have got, whole sentences): do them after exercise 14 if he is fast, or mark them as **Homework** for the holidays.",
      "Holidays: mark 2–3 exercises as Homework, close the class (Class: CLOSED) and tell him he can also do the Vocabulary flashcards.",
      "**'s** can be **is** or **has**: She's got a cat (= has). She's twelve (= is). Show it if he gets confused.",
      "Dyslexia: let him read each sentence aloud before he chooses. Every choose exercise is followed by a write exercise with the same words: if writing is hard, let him look back at the choose exercise. Exercise 16 is free writing: short answers are fine."
    ]
  },
  theory: [
    { at: 0, title: "Let’s fix it!", img: "1F527",
      rule: "Last time these were tricky. Let’s try them again! [[La última vez esto costó. ¡Probemos otra vez!]]",
      steps: [
        "Clocks: the **short hand** is the hour, the **long hand** is the minutes. [[La aguja corta es la hora y la larga, los minutos.]]",
        "**past** = after the hour (3:15 = quarter **past** three). **to** = before the next hour (2:45 = quarter **to** three). [[past = después de la hora; to = antes de la hora siguiente.]]",
        "**13th** = thirteenth · **30th** = thirtieth. Listen: thir**TEEN**th, **THIR**tieth."
      ],
      clocks: [
        { clock: [3, 15], en: "quarter past three" },
        { clock: [2, 45], en: "quarter to three" },
        { clock: [9, 5], en: "five past nine" },
        { clock: [11, 50], en: "ten to twelve" }
      ]
    },
    { at: 5, title: "Reading: Leo's birthday", voice: "teen_boy", img: "1F4D6", reading: true,
      text: [
        { img: "1F466", p: "Hi! My name is Leo. I'm twelve years old and I live in Sitges, near the beach. My birthday is on the 3rd of March." },
        { img: "1F95E", p: "On my birthday, I get up at seven o'clock. I have breakfast with my family: pancakes and orange juice. Yum!" },
        { img: "1F3EB", p: "I go to school at half past eight. My friends sing Happy Birthday in the classroom." },
        { img: "1F3D3", p: "I have lunch at school at two o'clock. In the afternoon, I play ping-pong with my best friend, Max." },
        { img: "1F382", p: "In the evening, we have a party at home. I have dinner with my grandparents and my cousins. There is a big chocolate cake!" },
        { img: "1F6CF", p: "I go to bed at ten o'clock. I'm tired, but I'm very happy." }
      ]
    },
    { at: 7, title: "My things", img: "1F392",
      rule: "Things we have. [[Cosas que tenemos.]]",
      cards: [
        { img: "1F6B2", en: "a bike", es: "una bici" },
        { img: "1F4F1", en: "a phone", es: "un móvil" },
        { img: "1F4BB", en: "a laptop", es: "un portátil" },
        { img: "1F4F7", en: "a camera", es: "una cámara" },
        { img: "1F4FA", en: "a TV", es: "una tele" },
        { img: "1F3A7", en: "headphones", es: "auriculares" },
        { img: "1F6F9", en: "a skateboard", es: "un monopatín" },
        { img: "1F3AE", en: "a games console", es: "una videoconsola" }
      ],
      cards2title: "Pets",
      cards2: [
        { img: "1F408", en: "a cat", es: "un gato" },
        { img: "1F415", en: "a dog", es: "un perro" },
        { img: "1F98E", en: "a lizard", es: "un lagarto" }
      ]
    },
    { at: 9, title: "have got", img: "1F381",
      rule: "We use **have got** to say what is ours. [[Usamos have got para decir lo que tenemos.]]",
      table: { head: ["", "✓ Positive", "✗ Negative", "? Question"], rows: [
        ["I / you / we / they", "I **have got** ('ve got) a bike.", "I **haven't got** a bike.", "**Have** you **got** a bike?"],
        ["he / she / it", "She **has got** ('s got) a cat.", "She **hasn't got** a cat.", "**Has** she **got** a cat?"]
      ]},
      examples: [
        "Have you got a pet? — **Yes, I have.** / **No, I haven't.**",
        "Has he got a phone? — **Yes, he has.** / **No, he hasn't.**"
      ],
      careful: [
        "he / she / it → **has** got. Not: he have got. [[Con he, she, it usamos has.]]",
        "**She's got** a cat = She **has** got a cat. But **She's** twelve = She **is** twelve."
      ]
    },
    { at: 14, title: "Reading: Noah's blog", voice: "teen_boy", img: "1F4AC", reading: true,
      text: [
        { img: "1F466", p: "Hi! I'm Noah and I'm twelve. This is my blog about my things." },
        { img: "1F6F9", p: "I've got a skateboard. It's blue and it's my favourite thing! I haven't got a bike." },
        { img: "1F3AE", p: "I've got a games console in my bedroom, but I haven't got a TV. My sister has got a TV." },
        { img: "1F4F1", p: "I haven't got a phone. My mum says: “When you are thirteen!”" },
        { img: "1F415", p: "We've got a dog. His name is Rocky. He's big and very funny. I'd like a lizard too, but my dad says no!" }
      ]
    },
    { at: 16, title: "I like and I'd like", img: "1F4AD",
      table: { head: ["", "Meaning", "Example"], rows: [
        ["**I like**", "me gusta (always)", "I **like** apples. I **like** swimming."],
        ["**I'd like** (= I would like)", "me gustaría / quisiera (now, please)", "I**'d like** an apple, please."]
      ]},
      examples: [
        "What would you like? — **I'd like** an orange juice, please.",
        "What's your favourite food? — **I like** pizza."
      ],
      careful: [ "To ask for something in a shop or a café, say **I'd like … , please.** It is polite. [[Para pedir algo, di I'd like…, please. Es educado.]]" ]
    },
    { at: 18, title: "Christmas!", img: "1F384",
      rule: "Merry Christmas! [[¡Feliz Navidad!]]",
      cards: [
        { img: "1F384", en: "a Christmas tree", es: "un árbol de Navidad" },
        { img: "1F381", en: "a present", es: "un regalo" },
        { img: "1F385", en: "Father Christmas", es: "Papá Noel" },
        { img: "26C4", en: "a snowman", es: "un muñeco de nieve" },
        { img: "2B50", en: "a star", es: "una estrella" },
        { img: "1F514", en: "a bell", es: "una campana" },
        { img: "1F9E6", en: "a stocking", es: "un calcetín de Navidad" },
        { img: "1F98C", en: "a reindeer", es: "un reno" }
      ],
      examples: [ "What would you like for Christmas? — **I'd like** a new bike!" ]
    },
    { at: 13, comic: true, title: "Comic: Have you got a games console?", img: "1F4AC",
      image: "img/comic-mythings-1.webp",
      panels: [
        { bg: "#cde7ff", fl: "#a7d58a", props: [["1F6B2", 10, 74, 20]], cast: [["me", 34], ["leo", 72]],
          say: [[1, "Hi! Have you got a bike?"], [0, "Yes, I have! Look!"]] },
        { bg: "#ffe7c2", fl: "#d9b48a", cast: [["me", 28], ["leo", 72]],
          say: [[1, "Have you got a games console?"], [0, "No, I haven't. 😢"]] },
        { bg: "#ffe7c2", fl: "#d9b48a", props: [["1F3AE", 50, 64, 16]], cast: [["me", 26], ["leo", 74]],
          say: [[1, "I've got a games console. And I've got two games!"], [0, "Cool! Can I play?"]] },
        { bg: "#ffe7c2", fl: "#d9b48a", cap: "Two hours later…", props: [["1F3C6", 50, 60, 14]], cast: [["me", 26], ["leo", 74]],
          say: [[0, "I won! I won again!"], [1, "Hmm… I haven't got a good game!", "th"]] }
      ] },
    { at: 16, comic: true, title: "Comic: I'd like a pet!", img: "1F98E",
      panels: [
        { bg: "#cde7ff", fl: "#a7d58a", props: [["1F4E6", 50, 70, 16]], cast: [["mia", 26], ["me", 74]],
          say: [[0, "Look! I've got a new pet!"], [1, "What is it? A dog?"]] },
        { bg: "#cde7ff", fl: "#a7d58a", props: [["1F98E", 50, 66, 24]], cast: [["mia", 22], ["me", 78]],
          say: [[0, "No! It's a lizard. Its name is Zip."], [1, "Wow! I'd like a lizard too!"]] },
        { bg: "#ffe7c2", fl: "#d9b48a", cap: "At home", cast: [["me", 28], ["mum", 72]],
          say: [[0, "Mum, can I have a lizard, please?"], [1, "No! You've got a dog!"]] },
        { bg: "#ffe7c2", fl: "#d9b48a", props: [["1F415", 70, 70, 26], ["2764", 70, 44, 8]], cast: [["me", 28]],
          say: [[0, "Sorry, Rex! I like you. You're the best dog!"], ["r", "Woof!"]] }
      ] }
  ],
  ex: [
    { k: 0, topic: "Let’s fix it: What time is it?", type: "choice", title: "Look at the clock. Choose the correct time.", help: "[[Mira el reloj. Elige la hora correcta.]] The short hand is the hour.", items: [
      { clock: [3, 15], q: "It's ___.", o: ["quarter to three", "quarter past three", "three past quarter"], a: 1, src: "s-2026-12-14|7|1" },
      { clock: [11, 0], q: "It's ___.", o: ["twelve o'clock", "half past eleven", "eleven o'clock"], a: 2, src: "s-2026-12-14|7|2" },
      { clock: [12, 50], q: "It's ___.", o: ["ten to one", "ten past twelve", "ten to twelve"], a: 0, src: "s-2026-12-14|7|3" },
      { clock: [7, 45], q: "It's ___.", o: ["quarter past seven", "quarter to eight", "quarter to seven"], a: 1, src: "s-2026-12-14|7|4" },
      { clock: [9, 5], q: "It's ___.", o: ["five to nine", "five past nine", "nine past five"], a: 1, src: "s-2026-12-14|7|7" },
      { clock: [4, 45], q: "It's ___.", o: ["quarter to five", "quarter past four", "quarter to four"], a: 0 },
      { clock: [6, 15], q: "It's ___.", o: ["quarter to six", "quarter past six", "six past quarter"], a: 1 },
      { clock: [1, 50], q: "It's ___.", o: ["ten to one", "ten past two", "ten to two"], a: 2 }
    ]},
    { k: 1, topic: "Let’s fix it: Ordinal numbers", type: "choice", title: "Look at the number. Choose the correct word.", help: "[[Mira el número. Elige la palabra correcta.]]", items: [
      { q: "30th = ___", o: ["thirteenth", "thirty", "thirtieth"], a: 2, src: "s-2026-12-14|0|6" },
      { q: "13th = ___", o: ["thirteenth", "thirtieth", "third"], a: 0 },
      { q: "3rd = ___", o: ["thirteenth", "third", "three"], a: 1 },
      { q: "31st = ___", o: ["thirty-first", "thirteenth", "thirty-one"], a: 0 }
    ]},
    { k: 2, topic: "Let’s fix it: My day", type: "order", title: "Put the sentences in order. What do you do first?", help: "[[Ordena las frases. ¿Qué haces primero?]]", items: [
      { list: ["I get up", "I have breakfast", "I go to school", "I have lunch", "I get home", "I do my homework", "I have dinner", "I go to bed"], src: "s-2026-12-14|5|0" }
    ]},
    { k: 3, topic: "Let’s fix it: Sentences", type: "order", title: "Put the words in order to make a sentence.", help: "[[Ordena las palabras para formar una frase.]]", items: [
      { w: "My birthday is on the ninth of July", src: "s-2026-12-14|8|4" },
      { w: "I get up at half past seven" },
      { w: "I have lunch at two o'clock" },
      { w: "What time do you get up?" }
    ]},
    { k: 4, topic: "Your day", type: "write", title: "Complete the sentences about your day. Write the time.", help: "[[Completa las frases sobre tu día. Escribe la hora.]] Example: at half past seven", items: [
      { img: "23F0", q: "I get up ___", free: true },
      { img: "1F3EB", q: "I go to school ___", free: true },
      { img: "1F35D", q: "I have dinner ___", free: true },
      { img: "1F6CF", q: "I go to bed ___", free: true }
    ]},
    { k: 5, topic: "Reading", type: "choice", title: "Read the text. Are the sentences true or false?", help: "[[Lee el texto. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "Leo is twelve years old.", o: ["True", "False"], a: 0 },
      { q: "Leo's birthday is on the 3rd of May.", o: ["True", "False"], a: 1 },
      { q: "He gets up at seven o'clock.", o: ["True", "False"], a: 0 },
      { q: "He goes to school at half past nine.", o: ["True", "False"], a: 1 },
      { q: "He plays football with Max.", o: ["True", "False"], a: 1 },
      { q: "There is a chocolate cake.", o: ["True", "False"], a: 0 }
    ]},
    { k: 6, topic: "Reading", type: "order", title: "Put the sentences in the order of Leo's day.", help: "[[Ordena las frases según el día de Leo.]]", items: [
      { list: ["Leo gets up.", "Leo has breakfast.", "Leo goes to school.", "Leo plays ping-pong.", "Leo has dinner.", "Leo goes to bed."] }
    ]},
    { k: 7, topic: "My things", type: "choice", title: "Look at the picture. Choose the correct word.", help: "[[Mira el dibujo. Elige la palabra correcta.]]", items: [
      { img: "1F6B2", q: "It's a ___.", o: ["bike", "camera", "phone"], a: 0 },
      { img: "1F4F7", q: "It's a ___.", o: ["TV", "camera", "laptop"], a: 1 },
      { img: "1F3A7", q: "They're ___.", o: ["headphones", "skateboards", "phones"], a: 0 },
      { img: "1F4BB", q: "It's a ___.", o: ["games console", "TV", "laptop"], a: 2 },
      { img: "1F6F9", q: "It's a ___.", o: ["skateboard", "bike", "lizard"], a: 0 },
      { img: "1F98E", q: "It's a ___.", o: ["cat", "lizard", "dog"], a: 1 }
    ]},
    { k: "w7", topic: "My things", type: "write", title: "Now write the words.", help: "[[Ahora escribe las palabras.]] The letters help you.", items: [
      { img: "1F4F7", q: "I've got a ___.", a: ["camera"], h: "c _ _ _ _ _" },
      { img: "1F6F9", q: "My friend has got a ___.", a: ["skateboard"], h: "s _ _ _ _ _ _ _ _ _" },
      { img: "1F98E", q: "My cousin has got a pet ___.", a: ["lizard"], h: "l _ _ _ _ _" },
      { img: "1F3A7", q: "I listen to music with my ___.", a: ["headphones"], h: "h _ _ _ _ _ _ _ _ _" },
      { img: "1F4BB", q: "My dad works on his ___.", a: ["laptop"], h: "l _ _ _ _ _" },
    ] },
    { k: 8, topic: "have got", type: "choice", title: "Choose the correct word: have or has.", help: "[[Elige la palabra correcta: have o has.]] he / she / it → has", items: [
      { img: "1F415", q: "I ___ got a dog.", o: ["have", "has"], a: 0 },
      { img: "1F408", q: "She ___ got a cat.", o: ["have", "has"], a: 1 },
      { img: "1F6B2", q: "We ___ got two bikes.", o: ["have", "has"], a: 0 },
      { img: "1F4F1", q: "My brother ___ got a new phone.", o: ["have", "has"], a: 1 },
      { img: "1F3AE", q: "They ___ got a games console.", o: ["have", "has"], a: 0 },
      { img: "1F4F7", q: "Lucy's dad ___ got a camera.", o: ["have", "has"], a: 1 }
    ]},
    { k: "w8", topic: "have got", type: "write", title: "Now write have or has.", help: "[[Ahora escribe have o has.]] he / she / it → has", words: ["have", "has"], items: [
      { q: "My mum ___ got a red car.", a: ["has"] },
      { q: "I ___ got two sisters.", a: ["have"] },
      { q: "Leo ___ got a ping-pong bat.", a: ["has"] },
      { q: "You ___ got a nice bag.", a: ["have"] },
      { q: "Our school ___ got a big garden.", a: ["has"] },
    ] },
    { k: 9, topic: "have got", type: "choice", title: "Choose the correct word: haven't or hasn't.", help: "[[Elige la palabra correcta: haven't o hasn't.]]", items: [
      { q: "I ___ got a lizard.", o: ["haven't", "hasn't"], a: 0 },
      { q: "He ___ got a laptop.", o: ["haven't", "hasn't"], a: 1 },
      { q: "We ___ got a garden.", o: ["haven't", "hasn't"], a: 0 },
      { q: "My sister ___ got a skateboard.", o: ["haven't", "hasn't"], a: 1 },
      { q: "You ___ got a pen. Here you are!", o: ["haven't", "hasn't"], a: 0 }
    ]},
    { k: "w9", topic: "have got", type: "write", title: "Now write haven't or hasn't.", help: "[[Ahora escribe haven't o hasn't.]]", words: ["haven't", "hasn't"], items: [
      { q: "My dad ___ got a bike.", a: ["hasn't","has not"] },
      { q: "We ___ got a dog.", a: ["haven't","have not"] },
      { q: "Lucy ___ got a phone.", a: ["hasn't","has not"] },
      { q: "They ___ got a garden.", a: ["haven't","have not"] },
      { q: "I ___ got a camera.", a: ["haven't","have not"] },
    ] },
    { k: 10, topic: "have got", type: "match", title: "Match the questions and the answers.", help: "[[Une las preguntas con las respuestas.]]", pairs: [
      ["Have you got a pet?", "Yes, I have. I've got a dog."],
      ["Has your sister got a phone?", "No, she hasn't."],
      ["Have your friends got bikes?", "Yes, they have."],
      ["Has your dad got a car?", "Yes, he has. It's red."],
      ["Have you got a skateboard?", "No, I haven't."]
    ]},
    { k: 11, topic: "Reading", type: "choice", title: "Read Noah's blog. Are the sentences true or false?", help: "[[Lee el blog de Noah. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "Noah has got a skateboard.", o: ["True", "False"], a: 0 },
      { q: "Noah has got a bike.", o: ["True", "False"], a: 1 },
      { q: "Noah has got a TV in his bedroom.", o: ["True", "False"], a: 1 },
      { q: "Noah hasn't got a phone.", o: ["True", "False"], a: 0 },
      { q: "Noah's family has got a cat.", o: ["True", "False"], a: 1 },
      { q: "Noah would like a lizard.", o: ["True", "False"], a: 0 }
    ]},
    { k: 12, topic: "About you", type: "write", title: "Write about you. Use have got or haven't got.", help: "[[Escribe sobre ti. Usa have got o haven't got.]] Example: I've got a bike. I haven't got a lizard.", items: [
      { img: "1F6B2", q: "A bike: I ___", free: true },
      { img: "1F4F1", q: "A phone: I ___", free: true },
      { img: "1F415", q: "A pet: I ___", free: true },
      { img: "1F3AE", q: "A games console: I ___", free: true }
    ]},
    { k: 13, topic: "I like / I'd like", type: "choice", title: "Choose the correct words: I like or I'd like.", help: "[[Elige las palabras correctas: I like o I'd like.]] I'd like = quisiera (now, please)", items: [
      { q: "What's your favourite food? — ___ pizza.", o: ["I like", "I'd like"], a: 0 },
      { q: "Can I help you? — Yes, ___ an orange juice, please.", o: ["I like", "I'd like"], a: 1 },
      { q: "Do you want apple or banana? — ___ a banana, please.", o: ["I like", "I'd like"], a: 1 },
      { q: "What do you do in your free time? — ___ playing football.", o: ["I like", "I'd like"], a: 0 },
      { q: "What would you like to eat? — ___ a cheese sandwich, please.", o: ["I like", "I'd like"], a: 1 },
      { q: "Which day of the week is the best? — ___ Fridays!", o: ["I like", "I'd like"], a: 0 }
    ]},
    { k: "w13", topic: "I like / I'd like", type: "write", title: "Now write I like or I'd like.", help: "[[Ahora escribe I like o I'd like.]]", words: ["I like", "I'd like"], items: [
      { q: "Do you like cats? — Yes, ___ cats.", a: ["I like"] },
      { q: "What would you like to drink? — ___ some water, please.", a: ["I'd like"] },
      { q: "What's your favourite sport? — ___ basketball.", a: ["I like"] },
      { q: "Are you hungry? — Yes, ___ a sandwich, please.", a: ["I'd like"] },
      { q: "Do you like music? — Yes, ___ rock music.", a: ["I like"] },
    ] },
    { k: 14, topic: "Christmas", type: "match", title: "Match the Christmas words in English and Spanish.", help: "[[Une las palabras de Navidad en inglés y en español.]]", pairs: [
      ["a Christmas tree", "un árbol de Navidad"], ["a present", "un regalo"], ["Father Christmas", "Papá Noel"],
      ["a snowman", "un muñeco de nieve"], ["a star", "una estrella"], ["a bell", "una campana"],
      ["a stocking", "un calcetín de Navidad"], ["a reindeer", "un reno"]
    ]},
    { k: 15, topic: "Christmas", type: "write", title: "Answer the questions about Christmas.", help: "[[Responde las preguntas sobre la Navidad.]] Example: I'd like a new skateboard.", items: [
      { img: "1F381", q: "What would you like for Christmas? I'd like ___", free: true },
      { img: "1F384", q: "Have you got a Christmas tree at home? ___", free: true }
    ]},
    { k: 16, topic: "Write it! · have got", type: "write", title: "Write have got or has got.", help: "[[Escribe have got o has got.]] he / she / it → has got", words: ["have got", "has got"], items: [
      { q: "I ___ a bike.", a: ["have got"] },
      { q: "My sister ___ a phone.", a: ["has got","'s got"] },
      { q: "We ___ a big garden.", a: ["have got"] },
      { q: "Leo ___ a skateboard.", a: ["has got","'s got"] },
      { q: "They ___ two cats.", a: ["have got"] },
    ] },
    { k: 17, topic: "Write it! · have got", type: "write", title: "Make the sentences negative. Write the whole sentence.", help: "[[Haz las frases negativas. Escribe la frase entera.]] haven't got / hasn't got", items: [
      { q: "I've got a dog. → ___", a: ["I haven't got a dog."] },
      { q: "She's got a laptop. → ___", a: ["She hasn't got a laptop."] },
      { q: "We've got a car. → ___", a: ["We haven't got a car."] },
      { q: "Tom has got a camera. → ___", a: ["Tom hasn't got a camera."] },
      { q: "They've got headphones. → ___", a: ["They haven't got headphones.","They haven't got any headphones."] },
    ] },
  ]
},
{
  id: "s-2026-12-14", date: "14.12.2026", title: "Dates and my day",
  plan: {
    goal: "**Goal:** say dates (the 9th of July), talk about his day and tell the time.",
    steps: [
      { t: "0–5'", what: "Warm-up chat: “How are you? What did you do at the weekend?” Short answers are fine." },
      { t: "5–15'", what: "Theory **Dates** (play the audio of the cards). Exercises **1** (ordinal numbers), **2** (birthdays) and **3** (days of the week)." },
      { t: "15–18'", what: "Exercise **4** (spelling). Skip it if time is short." },
      { t: "18–30'", what: "Theory **My day**: point at each picture, he repeats. Exercises **5** (pictures), **6** (order of the day) and **7** (morning, afternoon or evening)." },
      { t: "30–42'", what: "Theory **What time is it?**: o'clock, half past, quarter past/to, past/to. Exercises **8** (clocks) and **9** (word order)." },
      { t: "42–47'", what: "Speaking + writing: ask him “What time do you get up? When do you have dinner?” He completes exercise **10**." },
      { t: "47–57'", what: "**Reading: Leo's birthday.** Play the audio first, then he reads it aloud. Exercises **11**, **12** and **13**." },
      { t: "57–60'", what: "Wrap-up: add 3 new words to the Vocabulary bank. Next week: have got." }
    ],
    notes: [
      "Short on time: skip **4. Spell it**, or leave it as homework.",
      "If he finishes early: make quick exercises in **Now** with times (It's ___ → half past four, quarter to four…).",
      "Dyslexia: let him read the sentence aloud before he chooses; play the audio if he gets stuck."
    ]
  },
  theory: [
    { at: 0, title: "Dates", img: "1F4C6",
      rule: "For dates we use **ordinal numbers**. Most of them end in **-th** (4th, 5th, 20th…), but look: **1st, 2nd, 3rd, 21st, 22nd, 23rd, 31st**. [[Para las fechas usamos números ordinales. La mayoría terminan en -th (4th, 5th, 20th…), pero fíjate: 1st, 2nd, 3rd, 21st, 22nd, 23rd, 31st.]]",
      cards: [
        { big: "1st", en: "first" }, { big: "2nd", en: "second" }, { big: "3rd", en: "third" }, { big: "4th", en: "fourth" },
        { big: "5th", en: "fifth" }, { big: "12th", en: "twelfth" }, { big: "20th", en: "twentieth" }, { big: "31st", en: "thirty-first" }
      ],
      examples: [
        "When's your birthday? — It's on **the 9th of July**.",
        "We write **9th July** and we say **the ninth of July**."
      ],
      cards2title: "The months of the year",
      cards2hide: true,
      cards2: [
        { img: "26C4", en: "January", es: "enero" }, { img: "2744", en: "February", es: "febrero" },
        { img: "1F331", en: "March", es: "marzo" }, { img: "1F337", en: "April", es: "abril" },
        { img: "1F33C", en: "May", es: "mayo" }, { img: "1F353", en: "June", es: "junio" },
        { img: "1F3D6", en: "July", es: "julio" }, { img: "1F366", en: "August", es: "agosto" },
        { img: "1F342", en: "September", es: "septiembre" }, { img: "1F383", en: "October", es: "octubre" },
        { img: "1F327", en: "November", es: "noviembre" }, { img: "1F384", en: "December", es: "diciembre" }
      ]
    },
    { at: 4, title: "My day", img: "23F0",
      rule: "Things we do **every day**. [[Cosas que hacemos cada día.]]",
      cards: [
        { img: "23F0", en: "I get up", es: "me levanto" },
        { img: "1F963", en: "I have breakfast", es: "desayuno" },
        { img: "1F3EB", en: "I go to school", es: "voy al colegio" },
        { img: "1F37D", en: "I have lunch", es: "como" },
        { img: "1F3E0", en: "I get home", es: "llego a casa" },
        { img: "1F4DD", en: "I do my homework", es: "hago los deberes" },
        { img: "1F35D", en: "I have dinner", es: "ceno" },
        { img: "1F6CF", en: "I go to bed", es: "me voy a dormir" }
      ],
      rule2: "**in the** morning · **in the** afternoon · **in the** evening",
      cards2: [
        { img: "1F305", en: "in the morning", es: "por la mañana" },
        { img: "2600", en: "in the afternoon", es: "por la tarde" },
        { img: "1F319", en: "in the evening", es: "por la noche" }
      ],
      examples: [ "I get up **in the morning**.", "I do my homework **in the afternoon**.", "I have dinner **in the evening**." ]
    },
    { at: 7, title: "What time is it?", img: "231A",
      rule: "**o'clock** [[= en punto]] · **half past** [[= y media]] · **quarter past** [[= y cuarto]] · **quarter to** [[= menos cuarto]] · **past** [[= y]] · **to** [[= menos]]",
      clocks: [
        { clock: [7, 0], en: "seven o'clock" },
        { clock: [7, 30], en: "half past seven" },
        { clock: [7, 15], en: "quarter past seven" },
        { clock: [7, 45], en: "quarter to eight" },
        { clock: [7, 10], en: "ten past seven" },
        { clock: [7, 50], en: "ten to eight" }
      ],
      examples: [ "What time is it? — **It's** half past seven.", "I get up **at** seven o'clock." ]
    },
    { at: 10, title: "Reading: Leo's birthday", voice: "teen_boy", img: "1F4D6", reading: true,
      text: [
        { img: "1F466", p: "Hi! My name is Leo. I'm twelve years old and I live in Sitges, near the beach. My birthday is on the 3rd of March." },
        { img: "1F95E", p: "On my birthday, I get up at seven o'clock. I have breakfast with my family: pancakes and orange juice. Yum!" },
        { img: "1F3EB", p: "I go to school at half past eight. My friends sing Happy Birthday in the classroom." },
        { img: "1F3D3", p: "I have lunch at school at two o'clock. In the afternoon, I play ping-pong with my best friend, Max." },
        { img: "1F382", p: "In the evening, we have a party at home. I have dinner with my grandparents and my cousins. There is a big chocolate cake!" },
        { img: "1F6CF", p: "I go to bed at ten o'clock. I'm tired, but I'm very happy." }
      ]
    }
  ],
  ex: [
    { topic: "Ordinal numbers", type: "choice", title: "Look at the number. Choose the correct word.", help: "[[Mira el número. Elige la palabra correcta.]]", items: [
      { q: "7th = ___", o: ["seven", "seventh", "sevenst"], a: 1 },
      { q: "11th = ___", o: ["eleventh", "eleven", "oneth"], a: 0 },
      { q: "14th = ___", o: ["fourteen", "fortieth", "fourteenth"], a: 2 },
      { q: "19th = ___", o: ["nineteenth", "ninth", "nineteen"], a: 0 },
      { q: "23rd = ___", o: ["twenty-three", "twenty-third", "twenty-thirth"], a: 1 },
      { q: "28th = ___", o: ["twenty-eight", "twenty-eighth", "twenty-eighteen"], a: 1 },
      { q: "30th = ___", o: ["thirteenth", "thirty", "thirtieth"], a: 2 }
    ]},
    { topic: "Birthdays", type: "choice", title: "Read the date. Choose the correct word to complete it.", help: "[[Lee la fecha. Elige la palabra correcta para completarla.]]", items: [
      { img: "1F366", q: "4th August = the ___ of August", o: ["four", "fourth", "forty"], a: 1 },
      { img: "1F331", q: "27th March = the ___ of March", o: ["twenty-seventh", "twenty-seven", "seventeenth"], a: 0 },
      { img: "1F33C", q: "14th May = the ___ of May", o: ["fourth", "forty", "fourteenth"], a: 2 },
      { img: "1F337", q: "19th April = the ___ of April", o: ["nineteenth", "ninth", "nineteen"], a: 0 },
      { img: "1F327", q: "12th November = the ___ of November", o: ["twelve", "twelfth", "twentieth"], a: 1 }
    ]},
    { topic: "Days of the week", type: "match", title: "Match the days of the week in English and Spanish.", help: "[[Une los días de la semana en inglés y en español.]]", pairs: [
      ["Monday", "lunes"], ["Tuesday", "martes"], ["Wednesday", "miércoles"], ["Thursday", "jueves"],
      ["Friday", "viernes"], ["Saturday", "sábado"], ["Sunday", "domingo"]
    ]},
    { topic: "Spelling", type: "write", title: "Fill in the missing letters. Write the whole word.", help: "[[Completa las letras que faltan. Escribe la palabra entera.]]", items: [
      { q: "W e d _ _ _ d a y", a: ["wednesday"] },
      { q: "F e b _ _ _ _ y", a: ["february"] },
      { q: "T h _ _ s d a y", a: ["thursday"] },
      { q: "A _ _ u s t", a: ["august"] },
      { q: "D e c _ _ _ e r", a: ["december"] }
    ]},
    { topic: "My day", type: "choice", title: "Look at the picture. Choose the correct words to complete the sentence.", help: "[[Mira el dibujo. Elige las palabras correctas para completar la frase.]]", items: [
      { img: "23F0", q: "I ___ at seven o'clock.", o: ["get up", "go to bed", "have lunch"], a: 0 },
      { img: "1F963", q: "I have ___.", o: ["dinner", "breakfast", "homework"], a: 1 },
      { img: "1F3EB", q: "I go to ___.", o: ["bed", "home", "school"], a: 2 },
      { img: "1F4DD", q: "I do my ___.", o: ["homework", "breakfast", "school"], a: 0 },
      { img: "1F35D", q: "I have ___ in the evening.", o: ["breakfast", "dinner", "school"], a: 1 },
      { img: "1F6CF", q: "I go to ___ at ten o'clock.", o: ["school", "home", "bed"], a: 2 }
    ]},
    { topic: "My day", type: "order", title: "Put the sentences in order. What do you do first?", help: "[[Ordena las frases. ¿Qué haces primero?]]", items: [
      { list: ["I get up", "I have breakfast", "I go to school", "I have lunch", "I get home", "I do my homework", "I have dinner", "I go to bed"] }
    ]},
    { topic: "Morning, afternoon, evening", type: "choice", title: "Choose the correct word: morning, afternoon or evening.", help: "[[Elige la palabra correcta: morning, afternoon o evening.]]", items: [
      { img: "23F0", q: "I get up in the ___.", o: ["morning", "afternoon", "evening"], a: 0 },
      { img: "1F963", q: "I have breakfast in the ___.", o: ["morning", "afternoon", "evening"], a: 0 },
      { img: "1F37D", q: "I have lunch in the ___.", o: ["morning", "afternoon", "evening"], a: 1 },
      { img: "1F3E0", q: "I get home from school in the ___.", o: ["morning", "afternoon", "evening"], a: 1 },
      { img: "1F35D", q: "I have dinner in the ___.", o: ["morning", "afternoon", "evening"], a: 2 },
      { img: "1F6CF", q: "I go to bed in the ___.", o: ["morning", "afternoon", "evening"], a: 2 }
    ]},
    { topic: "What time is it?", type: "choice", title: "Look at the clock. Choose the correct time.", help: "[[Mira el reloj. Elige la hora correcta.]]", items: [
      { clock: [8, 30], q: "It's ___.", o: ["half past eight", "half past seven", "eight o'clock"], a: 0 },
      { clock: [3, 15], q: "It's ___.", o: ["quarter to three", "quarter past three", "three past quarter"], a: 1 },
      { clock: [11, 0], q: "It's ___.", o: ["twelve o'clock", "half past eleven", "eleven o'clock"], a: 2 },
      { clock: [12, 50], q: "It's ___.", o: ["ten to one", "ten past twelve", "ten to twelve"], a: 0 },
      { clock: [7, 45], q: "It's ___.", o: ["quarter past seven", "quarter to eight", "quarter to seven"], a: 1 },
      { clock: [10, 20], q: "It's ___.", o: ["twenty to ten", "ten past twenty", "twenty past ten"], a: 2 },
      { clock: [6, 0], q: "It's ___.", o: ["six o'clock", "half past six", "twelve o'clock"], a: 0 },
      { clock: [9, 5], q: "It's ___.", o: ["five to nine", "five past nine", "nine past five"], a: 1 }
    ]},
    { topic: "Sentences", type: "order", title: "Put the words in order to make a sentence.", help: "[[Ordena las palabras para formar una frase.]]", items: [
      { w: "I get up at half past seven" },
      { w: "I have lunch at two o'clock" },
      { w: "I go to bed at ten o'clock" },
      { w: "What time do you get up?" },
      { w: "My birthday is on the ninth of July" }
    ]},
    { topic: "Your day", type: "write", title: "Complete the sentences about your day. Write the time.", help: "[[Completa las frases sobre tu día. Escribe la hora.]] Example: at half past seven", items: [
      { q: "I get up ___", free: true },
      { q: "I go to school ___", free: true },
      { q: "I have dinner ___", free: true },
      { q: "I go to bed ___", free: true }
    ]},
    { topic: "Reading", type: "choice", title: "Read the text. Are the sentences true or false?", help: "[[Lee el texto. ¿Las frases son verdaderas o falsas?]]", items: [
      { q: "Leo is twelve years old.", o: ["True", "False"], a: 0 },
      { q: "Leo's birthday is on the 3rd of May.", o: ["True", "False"], a: 1 },
      { q: "He gets up at seven o'clock.", o: ["True", "False"], a: 0 },
      { q: "He goes to school at half past nine.", o: ["True", "False"], a: 1 },
      { q: "He plays football with Max.", o: ["True", "False"], a: 1 },
      { q: "There is a chocolate cake.", o: ["True", "False"], a: 0 }
    ]},
    { topic: "Reading", type: "choice", title: "Read the text again. Choose the correct answer.", help: "[[Vuelve a leer el texto. Elige la respuesta correcta.]]", items: [
      { q: "When is Leo's birthday?", o: ["On the 13th of March", "On the 3rd of March", "On the 3rd of May"], a: 1 },
      { q: "What does he have for breakfast?", o: ["Pancakes and orange juice", "Pizza and milk", "Cereal and tea"], a: 0 },
      { q: "What time does he have lunch?", o: ["At twelve o'clock", "At half past two", "At two o'clock"], a: 2 },
      { q: "Who is at the party?", o: ["His teachers", "His grandparents and cousins", "Max and his dog"], a: 1 }
    ]},
    { topic: "Reading", type: "order", title: "Put the sentences in the order of Leo's day.", help: "[[Ordena las frases según el día de Leo.]]", items: [
      { list: ["Leo gets up.", "Leo has breakfast.", "Leo goes to school.", "Leo plays ping-pong.", "Leo has dinner.", "Leo goes to bed."] }
    ]}
  ]
}
];

window.REVIEW = [
{ id: "r-there-is", title: "There is / There are",
  ex: [
  { topic: "There is / There are", type: "choice", title: "Complete the sentences with is or are.", help: "[[Completa las frases con is o are.]] One thing → is · two or more → are", items: [
    { q: "There ___ a dog in the park.", o: ["is", "are"], a: 0 },
    { q: "There ___ two cats on the sofa.", o: ["is", "are"], a: 1 },
    { q: "There ___ a cinema in Castelldefels.", o: ["is", "are"], a: 0 },
    { q: "There ___ five pens in my bag.", o: ["is", "are"], a: 1 },
    { q: "There ___ an apple on the table.", o: ["is", "are"], a: 0 },
    { q: "There ___ a lot of people on the beach.", o: ["is", "are"], a: 1 },
    { q: "There ___ one screen in my classroom.", o: ["is", "are"], a: 0 },
    { q: "There ___ three windows in my bedroom.", o: ["is", "are"], a: 1 }
  ]},
  { topic: "There is / There are", type: "choice", title: "Look at the picture. Choose There is or There are.", help: "[[Mira el dibujo. Elige There is o There are.]] Count the things!", items: [
    { img: ["1F34E"], q: "___ an apple.", o: ["There is", "There are"], a: 0 },
    { img: ["1F408", "1F408", "1F408"], q: "___ three cats.", o: ["There is", "There are"], a: 1 },
    { img: ["1F415"], q: "___ a dog.", o: ["There is", "There are"], a: 0 },
    { img: ["1F4D5", "1F4D5"], q: "___ two books.", o: ["There is", "There are"], a: 1 },
    { img: ["1F6B2"], q: "___ a bike.", o: ["There is", "There are"], a: 0 },
    { img: ["1F333", "1F333", "1F333", "1F333"], q: "___ four trees.", o: ["There is", "There are"], a: 1 }
  ]},
  { topic: "There is / There are", type: "write", title: "Look at the picture. Write There is or There are.", help: "[[Mira el dibujo. Escribe There is o There are.]]", items: [
    { img: ["26BD"], q: "___ a football.", a: ["there is", "there's"] },
    { img: ["1F98B", "1F98B"], q: "___ two butterflies.", a: ["there are"] },
    { img: ["1F3E0"], q: "___ a house.", a: ["there is", "there's"] },
    { img: ["1F697", "1F697", "1F697"], q: "___ three cars.", a: ["there are"] },
    { img: ["1F426", "1F426", "1F426", "1F426", "1F426"], q: "___ five birds.", a: ["there are"] }
  ]},
  { topic: "There is / There are", type: "choice", title: "Questions and negatives. Choose the correct word.", help: "[[Preguntas y negativas. Elige la palabra correcta.]] Is there…? · Are there…? · isn't · aren't", items: [
    { q: "___ there a cinema in your town? — Yes, there is.", o: ["Is", "Are"], a: 0 },
    { q: "___ there two teachers in your class?", o: ["Is", "Are"], a: 1 },
    { q: "Is there a TV in your bedroom? — No, there ___.", o: ["isn't", "aren't"], a: 0 },
    { q: "Are there any shops near your house? — No, there ___.", o: ["isn't", "aren't"], a: 1 },
    { q: "There ___ a swimming pool at my school.", o: ["isn't", "aren't"], a: 0 },
    { q: "There ___ any sharks in the pool!", o: ["isn't", "aren't"], a: 1 }
  ]},
  { topic: "There is / There are", type: "order", title: "Put the words in order to make a sentence.", help: "[[Ordena las palabras para formar una frase.]]", items: [
    { w: "There is a big park near my house" },
    { w: "There are two beds in my room" },
    { w: "Is there a supermarket in your street?" },
    { w: "There aren't any sharks in the pool" }
  ]}
]},
{ id: "r-to-be", title: "Verb to be",
  ex: [
  { topic: "Verb to be", type: "choice", title: "Complete the sentences with am, is or are.", help: "[[Completa las frases con am, is o are.]] I am · he / she / it is · we / you / they are", items: [
    { q: "I ___ twelve years old.", o: ["am", "is", "are"], a: 0 },
    { q: "My mum ___ at home.", o: ["am", "is", "are"], a: 1 },
    { q: "We ___ from Spain.", o: ["am", "is", "are"], a: 2 },
    { q: "The dog ___ hungry.", o: ["am", "is", "are"], a: 1 },
    { q: "They ___ my cousins.", o: ["am", "is", "are"], a: 2 },
    { q: "___ you from Barcelona?", o: ["Am", "Is", "Are"], a: 2 },
    { q: "___ Lena from New York?", o: ["Am", "Is", "Are"], a: 1 },
    { q: "Tom and Jan ___ friends.", o: ["am", "is", "are"], a: 2 }
  ]},
  { topic: "Verb to be", type: "write", title: "Write am, is or are.", help: "[[Escribe am, is o are.]] I → am · he / she / it → is · we / you / they → are", words: ["am", "is", "are"], items: [
    { q: "My brother ___ ten years old.", a: ["is"] },
    { q: "I ___ in the kitchen.", a: ["am"] },
    { q: "You ___ my best friend.", a: ["are"] },
    { q: "The cats ___ under the bed.", a: ["are"] },
    { q: "It ___ cold today.", a: ["is"] },
    { q: "My grandma and I ___ at the park.", a: ["are"] }
  ]},
  { topic: "Verb to be: negative", type: "choice", title: "Choose the correct negative.", help: "[[Elige la forma negativa correcta.]] I'm not · he / she / it isn't · we / you / they aren't", items: [
    { q: "I ___ tired.", o: ["'m not", "isn't", "aren't"], a: 0 },
    { q: "My dad ___ at work.", o: ["'m not", "isn't", "aren't"], a: 1 },
    { q: "We ___ late.", o: ["'m not", "isn't", "aren't"], a: 2 },
    { q: "The pizza ___ hot.", o: ["'m not", "isn't", "aren't"], a: 1 },
    { q: "My shoes ___ new.", o: ["'m not", "isn't", "aren't"], a: 2 }
  ]},
  { topic: "Verb to be: negative", type: "write", title: "Make the sentences negative.", help: "[[Escribe las frases en negativa.]] is → isn't · are → aren't · am → 'm not", words: ["'m not", "isn't", "aren't"], items: [
    { q: "She is at school. → She ___ at school.", a: ["isn't", "is not"] },
    { q: "They are hungry. → They ___ hungry.", a: ["aren't", "are not"] },
    { q: "I am eleven. → I ___ eleven.", a: ["'m not", "am not"] },
    { q: "The book is boring. → The book ___ boring.", a: ["isn't", "is not"] },
    { q: "You are in my team. → You ___ in my team.", a: ["aren't", "are not"] }
  ]},
  { topic: "Verb to be: questions", type: "match", title: "Match the questions and the answers.", help: "[[Une las preguntas con las respuestas.]]", pairs: [
    ["Are you happy?", "Yes, I am."],
    ["Is your sister twelve?", "No, she isn't. She's nine."],
    ["Are your friends at home?", "Yes, they are."],
    ["Is the dog in the garden?", "No, it isn't."],
    ["Is your dad a teacher?", "Yes, he is."]
  ]},
  { topic: "Verb to be: questions", type: "order", title: "Put the words in order to make a question.", help: "[[Ordena las palabras para formar una pregunta.]] Questions start with Am, Is or Are.", items: [
    { w: "Are you from Spain?" },
    { w: "Is your house big?" },
    { w: "Are they in the car?" },
    { w: "Is it your birthday today?" }
  ]},
  { topic: "Verb to be: short answers", type: "write", title: "Answer the questions. Write short answers.", help: "[[Contesta las preguntas con respuestas cortas.]] Yes, I am. · No, he isn't. · Yes, they are.", items: [
    { q: "Are you twelve? → Yes, I ___.", a: ["am"], h: "✓ yes" },
    { q: "Is Leo your cousin? → No, he ___.", a: ["isn't", "is not"], h: "✗ no" },
    { q: "Are the girls at school? → Yes, they ___.", a: ["are"], h: "✓ yes" },
    { q: "Is the door open? → No, it ___.", a: ["isn't", "is not"], h: "✗ no" },
    { q: "Is your mum at home? → Yes, she ___.", a: ["is"], h: "✓ yes" }
  ]}
]},
{ id: "r-pronouns", title: "Pronouns",
  ex: [
  { topic: "Pronouns", type: "choice", title: "Read the first sentence. Choose the correct pronoun for the second sentence.", help: "[[Lee la primera frase. Elige el pronombre correcto para la segunda frase.]] he · she · it · we · you · they", items: [
    { q: "Anna is my friend. → ___ is my friend.", o: ["He", "She", "It"], a: 1 },
    { q: "The dog is big. → ___ is big.", o: ["He", "It", "They"], a: 1 },
    { q: "Peter is ten. → ___ is ten.", o: ["He", "She", "We"], a: 0 },
    { q: "My parents are at home. → ___ are at home.", o: ["We", "It", "They"], a: 2 },
    { q: "Jack and I are friends. → ___ are friends.", o: ["They", "We", "You"], a: 1 },
    { q: "The books are new. → ___ are new.", o: ["It", "They", "We"], a: 1 },
    { q: "You and Sarah are classmates. → ___ are classmates.", o: ["You", "We", "They"], a: 0 }
  ]},
  { topic: "Pronouns", type: "choice", title: "Choose the correct object pronoun.", help: "[[Elige el pronombre de objeto correcto.]] me · you · him · her · it · us · them", items: [
    { q: "I love my mum. I love ___.", o: ["she", "her", "him"], a: 1 },
    { q: "She likes Tom. She likes ___.", o: ["him", "he", "them"], a: 0 },
    { q: "Can you help ___, please?", o: ["I", "my", "me"], a: 2 },
    { q: "I have a dog. I walk ___ every day.", o: ["it", "him", "they"], a: 0 },
    { q: "My pens are on the desk. Can you get ___?", o: ["they", "it", "them"], a: 2 },
    { q: "Our teacher gives ___ good marks.", o: ["we", "us", "our"], a: 1 },
    { q: "I play football with ___.", o: ["he", "him", "his"], a: 1 }
  ]}
]},
{ id: "r-his-her", title: "His / Her",
  ex: [
  { topic: "His / Her", type: "choice", title: "Complete the sentences with his or her.", help: "[[Completa las frases con his o her.]] a boy → his · a girl → her", items: [
    { q: "Tom has a dog. It's ___ dog.", o: ["his", "her"], a: 0 },
    { q: "Anna has a book. It's ___ book.", o: ["his", "her"], a: 1 },
    { q: "This is Sarah and ___ brother.", o: ["his", "her"], a: 1 },
    { q: "Peter is with ___ grandma.", o: ["his", "her"], a: 0 },
    { q: "My sister loves ___ cat.", o: ["his", "her"], a: 1 },
    { q: "My dad is in ___ car.", o: ["his", "her"], a: 0 }
  ]}
]},
{ id: "r-family", title: "Family",
  ex: [
  { topic: "Family", type: "match", title: "Match the family words in English and Spanish.", help: "[[Une las palabras de la familia en inglés y en español.]]", pairs: [
    ["mum", "madre"], ["dad", "padre"], ["brother", "hermano"], ["sister", "hermana"],
    ["grandma", "abuela"], ["grandpa", "abuelo"], ["aunt", "tía"], ["uncle", "tío"], ["cousin", "primo / prima"]
  ]}
]},
{ id: "r-countries", title: "Countries",
  ex: [
  { topic: "Countries", type: "match", title: "Match each country with its nationality.", help: "[[Une cada país con su nacionalidad.]] Example: Spain → Spanish", pairs: [
    ["Italy", "Italian"], ["Russia", "Russian"], ["Turkey", "Turkish"], ["Mexico", "Mexican"],
    ["Belgium", "Belgian"], ["Colombia", "Colombian"], ["The United States", "American"], ["Great Britain", "British"]
  ]}
]},
{ id: "r-can-could", title: "Can / Could",
  ex: [
  { topic: "Can / Could", type: "choice", title: "Complete the sentences with can, can't, could or couldn't.", help: "[[Completa las frases con can, can't, could o couldn't. could = podía · couldn't = no podía]]", items: [
    { q: "Fish ___ swim.", o: ["can", "can't"], a: 0 },
    { q: "Dogs ___ fly.", o: ["can", "can't"], a: 1 },
    { q: "When I was a baby, I ___ walk.", o: ["could", "couldn't"], a: 1 },
    { q: "When I was eight, I ___ ride a bike.", o: ["could", "couldn't"], a: 0 },
    { q: "Babies ___ drive a car.", o: ["can", "can't"], a: 1 },
    { q: "When she was five, she ___ swim.", o: ["could", "couldn't"], a: 0 }
  ]}
]},
{ id: "r-places", title: "Prepositions",
  ex: [
  { topic: "Prepositions", type: "choice", title: "Choose the correct preposition.", help: "[[Elige la preposición correcta.]] on · in · under · behind · in front of · between", items: [
    { q: "The book is ___ the desk. [[(encima)]]", o: ["on", "under", "in"], a: 0 },
    { q: "The pen is ___ my bag. [[(dentro)]]", o: ["on", "in", "behind"], a: 1 },
    { q: "The ball is ___ the bed. [[(debajo)]]", o: ["on", "between", "under"], a: 2 },
    { q: "The board is ___ the door and the window. [[(entre)]]", o: ["between", "behind", "in"], a: 0 },
    { q: "The cat is ___ the sofa. [[(detrás)]]", o: ["in front of", "behind", "on"], a: 1 },
    { q: "The car is ___ the house. [[(delante)]]", o: ["under", "in", "in front of"], a: 2 }
  ]}
]}
];
