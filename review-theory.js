// Theory for the Review pages: shown at the top of each page, before "Let's practise".
// Block fields: title, img, rule, steps[], table{head,rows}, cards[], careful[], examples[]. Spanish in [[...]].
window.REVIEW_THEORY = {
"r-there-is": [
  { title: "There is / There are", img: "1F3D9",
    rule: "We use **there is** and **there are** to say that something **exists** or is **in a place**. In Spanish it is **hay**. [[Usamos there is y there are para decir que algo existe o está en un lugar. En español es «hay».]]",
    steps: [
      "**Count** the things. Is it **one** thing or **more than one**? [[Cuenta las cosas. ¿Es una cosa o más de una?]]",
      "**One** thing → **There is** (short form: **There's**). [[Una cosa → There is.]]",
      "**Two or more** things → **There are**. [[Dos o más cosas → There are.]]"
    ],
    cards: [
      { img: "1F34E", en: "There **is** an apple." },
      { img: ["1F34E", "1F34E", "1F34E"], en: "There **are** three apples." },
      { img: "1F415", en: "There **is** a dog." },
      { img: ["1F415", "1F415"], en: "There **are** two dogs." }
    ]
  },
  { title: "Negatives and questions", img: "2753",
    rule: "To say **no** we add **not**: isn't / aren't. To ask, we put **is** or **are** **first**. [[Para decir que no, añadimos not. Para preguntar, ponemos is o are delante.]]",
    table: { head: ["", "One thing", "Two or more things"], rows: [
      ["✓ Positive", "There **is** a park.", "There **are** two parks."],
      ["✗ Negative", "There **isn't** a park.", "There **aren't** any parks."],
      ["? Question", "**Is there** a park?", "**Are there** any parks?"],
      ["Short answer", "Yes, there is. / No, there isn't.", "Yes, there are. / No, there aren't."]
    ]},
    careful: [
      "✗ There is two cats. → ✓ There **are** two cats.",
      "✗ There are a dog. → ✓ There **is** a dog.",
      "✗ There is a cinema? → ✓ **Is there** a cinema?"
    ]
  }
],
"r-to-be": [
  { title: "The verb to be", img: "1F44B",
    rule: "**to be** means **ser** or **estar**. It is the most important verb in English! It changes with the person: **am**, **is**, **are**. [[to be significa ser o estar. Es el verbo más importante en inglés. Cambia según la persona: am, is, are.]]",
    steps: [
      "Find the person: I, you, he, she, it, we, they. [[Busca la persona.]]",
      "**I** → **am** [[I → am]]",
      "**he / she / it** (one person or one thing) → **is** [[he / she / it → is]]",
      "**we / you / they** → **are** [[we / you / they → are]]"
    ],
    table: { head: ["Person", "Long form", "Short form", "Spanish"], rows: [
      ["I", "I **am**", "I'm", "[[yo soy / estoy]]"],
      ["you", "you **are**", "you're", "[[tú eres / estás]]"],
      ["he", "he **is**", "he's", "[[él es / está]]"],
      ["she", "she **is**", "she's", "[[ella es / está]]"],
      ["it", "it **is**", "it's", "[[es / está (cosa o animal)]]"],
      ["we", "we **are**", "we're", "[[nosotros somos / estamos]]"],
      ["they", "they **are**", "they're", "[[ellos son / están]]"]
    ]},
    cards: [
      { img: "1F64B", en: "I **am** twelve." }, { img: "1F467", en: "She **is** my sister." },
      { img: "1F415", en: "It **is** hungry." }, { img: "1F46A", en: "They **are** at home." }
    ]
  },
  { title: "Negatives and questions", img: "2753",
    rule: "**Negative:** add **not** after am / is / are. **Question:** put am / is / are **at the start**. [[Negativa: añade not después de am / is / are. Pregunta: pon am / is / are al principio.]]",
    table: { head: ["", "✓ Positive", "✗ Negative", "? Question"], rows: [
      ["I", "I **am** tired.", "I'**m not** tired.", "**Am** I tired?"],
      ["he / she / it", "He **is** at school.", "He **isn't** at school.", "**Is** he at school?"],
      ["we / you / they", "They **are** happy.", "They **aren't** happy.", "**Are** they happy?"]
    ]},
    steps: [
      "You **are** from Spain. → **Are** you from Spain? [[Para preguntar, el verbo va primero.]]",
      "Short answers: Yes, I **am**. / No, I'**m not**. · Yes, she **is**. / No, she **isn't**."
    ],
    careful: [
      "✗ I is twelve. → ✓ I **am** twelve.",
      "✗ My parents is at home. → ✓ My parents **are** at home. (two people → are)",
      "✗ You are from Spain? → ✓ **Are you** from Spain?",
      "✗ I no am tired. → ✓ I **am not** tired."
    ]
  }
],
"r-pronouns": [
  { title: "What is a pronoun?", img: "1F465",
    rule: "A **pronoun** is a short word that we use **instead of a name**, so we don't repeat the name. [[Un pronombre es una palabra corta que usamos en lugar de un nombre, para no repetirlo.]]",
    steps: [
      "Find the name: **Anna** is my friend. [[Busca el nombre.]]",
      "Is it a boy, a girl, a thing or animal, or more than one? [[¿Es un chico, una chica, una cosa o animal, o más de uno?]]",
      "Change the name for the pronoun: **She** is my friend. [[Cambia el nombre por el pronombre.]]"
    ],
    cards: [
      { img: "1F466", en: "Tom → **he**" }, { img: "1F467", en: "Anna → **she**" },
      { img: "1F415", en: "the dog → **it**" }, { img: "1F46B", en: "Tom and I → **we**" },
      { img: "1F46A", en: "Tom and Anna → **they**" }, { img: "1F449", en: "you → **you**" }
    ],
    table: { head: ["English", "Spanish", "Example"], rows: [
      ["**I**", "[[yo]]", "**I** am Martín."], ["**you**", "[[tú]]", "**You** are my teacher."],
      ["**he**", "[[él]]", "**He** is funny."], ["**she**", "[[ella]]", "**She** is ten."],
      ["**it**", "[[cosa o animal]]", "**It** is big."], ["**we**", "[[nosotros]]", "**We** are friends."],
      ["**you**", "[[vosotros]]", "**You** are students."], ["**they**", "[[ellos / ellas]]", "**They** are at home."]
    ]},
    careful: [
      "**it** is for things and animals: the dog → **it**, the computer → **it**.",
      "**they** is for two or more: my parents → **they**, the books → **they**."
    ]
  },
  { title: "Object pronouns", img: "1F449",
    rule: "Pronouns **before the verb**: I, he, she… Pronouns **after the verb**: me, him, her… [[Antes del verbo: I, he, she… Después del verbo: me, him, her…]]",
    steps: [
      "Look at the verb. Is the pronoun **before** or **after** it? [[Mira el verbo. ¿El pronombre va antes o después?]]",
      "**She** loves **him**. → she: before the verb · him: after the verb.",
      "After **with**, **to**, **for** we also use me, him, her…: I play **with him**."
    ],
    table: { head: ["Before the verb", "After the verb", "Example"], rows: [
      ["I", "**me**", "Can you help **me**?"], ["you", "**you**", "I see **you**."],
      ["he", "**him**", "I like **him**."], ["she", "**her**", "I love **her**."],
      ["it", "**it**", "I walk **it**."], ["we", "**us**", "Help **us**!"], ["they", "**them**", "I see **them**."]
    ]},
    careful: [
      "✗ I play with he. → ✓ I play with **him**.",
      "✗ Her is my friend. → ✓ **She** is my friend.",
      "✗ Can you help I? → ✓ Can you help **me**?"
    ]
  }
],
"r-his-her": [
  { title: "His or her?", img: "1F46B",
    rule: "**his** and **her** tell us **who something belongs to**. In Spanish both are **su**! [[his y her dicen de quién es algo. En español los dos son «su».]]",
    steps: [
      "Look at the **owner** (who has it), not at the thing. [[Mira al dueño, no a la cosa.]]",
      "The owner is a **boy or a man** → **his**. [[Si es un chico o un hombre → his.]]",
      "The owner is a **girl or a woman** → **her**. [[Si es una chica o una mujer → her.]]"
    ],
    cards: [
      { img: "1F466", en: "Tom → **his** dog" }, { img: "1F468", en: "my dad → **his** car" },
      { img: "1F467", en: "Anna → **her** book" }, { img: "1F469", en: "my mum → **her** phone" }
    ],
    careful: [
      "Anna's dad → **her** dad (Anna is a girl, so **her**, even if the dad is a man).",
      "✗ Tom and her sister → ✓ Tom and **his** sister."
    ]
  }
],
"r-family": [
  { title: "My family", img: "1F46A",
    rule: "Words for the people in your family. [[Palabras para las personas de tu familia.]]",
    cards: [
      { img: "1F469", en: "mum", es: "madre" }, { img: "1F468", en: "dad", es: "padre" },
      { img: "1F466", en: "brother", es: "hermano" }, { img: "1F467", en: "sister", es: "hermana" },
      { img: "1F475", en: "grandma", es: "abuela" }, { img: "1F474", en: "grandpa", es: "abuelo" }
    ],
    table: { head: ["English", "Spanish", "Who?"], rows: [
      ["**parents**", "[[padres]]", "mum + dad"], ["**grandparents**", "[[abuelos]]", "grandma + grandpa"],
      ["**aunt**", "[[tía]]", "your mum's or dad's sister"], ["**uncle**", "[[tío]]", "your mum's or dad's brother"],
      ["**cousin**", "[[primo / prima]]", "your aunt's or uncle's child"]
    ]},
    careful: [ "**parents** = mum and dad. It is NOT «parientes».", "**cousin** is for boys and girls." ],
    examples: [ "My **dad**'s name is Alex.", "I have got one **brother** and two **cousins**." ]
  }
],
"r-countries": [
  { title: "Countries and nationalities", img: "1F30D",
    rule: "**Country** = the place. **Nationality** = the people from that place. [[País = el lugar. Nacionalidad = las personas de ese lugar.]]",
    steps: [
      "Where are you from? → I'm from **Spain**. (country) [[¿De dónde eres? → Soy de España.]]",
      "What nationality are you? → I'm **Spanish**. (nationality) [[Soy español.]]",
      "In English, countries **and** nationalities start with a **CAPITAL** letter. [[En inglés, países y nacionalidades van con mayúscula.]]"
    ],
    cards: [
      { img: "1F1EA-1F1F8", en: "Spain → **Spanish**" }, { img: "1F1EE-1F1F9", en: "Italy → **Italian**" },
      { img: "1F1EC-1F1E7", en: "Great Britain → **British**" }, { img: "1F1FA-1F1F8", en: "The United States → **American**" },
      { img: "1F1F2-1F1FD", en: "Mexico → **Mexican**" }, { img: "1F1F9-1F1F7", en: "Turkey → **Turkish**" }
    ],
    careful: [ "✗ I'm from Spanish. → ✓ I'm from **Spain**. I'm **Spanish**.", "✗ spanish → ✓ **S**panish" ]
  }
],
"r-can-could": [
  { title: "Can and could", img: "1F4AA",
    rule: "**can** = you are able to do something **now**. **could** = you were able to do it **in the past**. [[can = puedes / sabes hacerlo ahora. could = podías / sabías hacerlo en el pasado.]]",
    steps: [
      "can / could + verb. **No «to»**: I can swim. [[Después de can no va «to».]]",
      "It is the **same for all persons**: I can, he can, they can. [[Es igual para todas las personas.]]",
      "Negative: **can't** / **couldn't**. Question: **Can** you…? / **Could** you…?"
    ],
    table: { head: ["", "Now", "In the past"], rows: [
      ["✓", "I **can** swim.", "I **could** swim."],
      ["✗", "I **can't** swim.", "I **couldn't** swim."],
      ["?", "**Can** you swim?", "**Could** you swim?"]
    ]},
    cards: [
      { img: "1F41F", en: "Fish **can** swim." }, { img: "1F426", en: "Birds **can** fly." },
      { img: "1F415", en: "Dogs **can't** fly." }, { img: "1F476", en: "Babies **couldn't** walk." }
    ],
    careful: [ "✗ He cans swim. → ✓ He **can** swim.", "✗ I can to dance. → ✓ I **can** dance." ]
  }
],
"r-places": [
  { title: "Where is the ball?", img: "26BD",
    rule: "**Prepositions of place** tell us **where** something is. [[Las preposiciones de lugar nos dicen dónde está algo.]]",
    cards: [
      { prep: "on", en: "**on** the box", es: "encima de" }, { prep: "in", en: "**in** the box", es: "dentro de" },
      { prep: "under", en: "**under** the table", es: "debajo de" }, { prep: "behind", en: "**behind** the box", es: "detrás de" },
      { prep: "front", en: "**in front of** the box", es: "delante de" }, { prep: "between", en: "**between** the boxes", es: "entre" }
    ],
    careful: [ "**in front of** has three words: in + front + of.", "**between** is for a thing in the middle of **two** things." ],
    examples: [ "The book is **on** the desk.", "My phone is **in** my bag.", "The cat is **under** the bed." ]
  }
]
};
