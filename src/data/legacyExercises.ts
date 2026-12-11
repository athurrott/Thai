import type { Exercise } from '../types/curriculum';

export const LEGACY_EXERCISES: Exercise[] = [
  {
    "id": "pos-1",
    "level": "1",
    "topic": "possessive",
    "mode": "tiles",
    "bookRef": "Thai 1 · Lesson 1",
    "english": "My house",
    "speaker": "Male speaker (phǒm)",
    "answer": [
      {
        "th": "บ้าน",
        "ph": "bâan"
      },
      {
        "th": "ของ",
        "ph": "khɔ̌ɔŋ"
      },
      {
        "th": "ผม",
        "ph": "phǒm"
      }
    ],
    "distractors": [
      {
        "th": "ฉัน",
        "ph": "chǎn"
      },
      {
        "th": "เป็น",
        "ph": "bpen"
      }
    ],
    "hint": "Start with the object owned (บ้าน), then add ของ (of), then the male speaker pronoun.",
    "explanation": "Thai places the possessed noun first, followed by ของ (khɔ̌ɔŋ, \"of / belong to\"), and then the owner (ผม phǒm)."
  },
  {
    "id": "pos-2",
    "level": "1",
    "topic": "possessive",
    "mode": "tiles",
    "bookRef": "Thai 1 · Lesson 1",
    "english": "Your teacher",
    "speaker": "Polite male speaker (khráp)",
    "answer": [
      {
        "th": "ครู",
        "ph": "khruu"
      },
      {
        "th": "ของ",
        "ph": "khɔ̌ɔŋ"
      },
      {
        "th": "คุณ",
        "ph": "khun"
      },
      {
        "th": "ครับ",
        "ph": "khráp"
      }
    ],
    "distractors": [
      {
        "th": "เขา",
        "ph": "khǎw"
      },
      {
        "th": "ไหม",
        "ph": "mǎi"
      }
    ],
    "hint": "Place ครู (teacher) before ของ คุณ, and finish with the polite particle ครับ.",
    "explanation": "Literally \"teacher of you\": ครู (khruu) + ของ (khɔ̌ɔŋ) + คุณ (khun) + ครับ (khráp)."
  },
  {
    "id": "pos-3",
    "level": "1",
    "topic": "possessive",
    "mode": "blank",
    "bookRef": "Thai 1 · Lesson 1",
    "english": "Their books",
    "speaker": "Neutral phrase",
    "sentenceBefore": [
      {
        "th": "หนังสือ",
        "ph": "nǎŋ-sɯ̌ɯ"
      }
    ],
    "sentenceAfter": [
      {
        "th": "พวกเขา",
        "ph": "phûak-khǎw"
      }
    ],
    "correctChoice": {
      "th": "ของ",
      "ph": "khɔ̌ɔŋ"
    },
    "choices": [
      {
        "th": "ของ",
        "ph": "khɔ̌ɔŋ"
      },
      {
        "th": "กว่า",
        "ph": "gwàa"
      },
      {
        "th": "ที่",
        "ph": "thîi"
      },
      {
        "th": "ใน",
        "ph": "nai"
      }
    ],
    "hint": "Which connector links a noun (หนังสือ) to its owner (พวกเขา)?",
    "explanation": "ของ (khɔ̌ɔŋ) links the possessed noun หนังสือ (nǎŋ-sɯ̌ɯ) to the pronoun พวกเขา (phûak-khǎw, they/them)."
  },
  {
    "id": "pos-4",
    "level": "3",
    "topic": "possessive",
    "mode": "tiles",
    "bookRef": "Thai 3 · Lesson 4",
    "english": "He is my older sister's boyfriend.",
    "speaker": "Male speaker (phǒm)",
    "answer": [
      {
        "th": "เขา",
        "ph": "khǎw"
      },
      {
        "th": "เป็น",
        "ph": "bpen"
      },
      {
        "th": "แฟน",
        "ph": "fɛɛn"
      },
      {
        "th": "ของ",
        "ph": "khɔ̌ɔŋ"
      },
      {
        "th": "พี่สาว",
        "ph": "phîi-sǎaw"
      },
      {
        "th": "ผม",
        "ph": "phǒm"
      }
    ],
    "distractors": [
      {
        "th": "น้องสาว",
        "ph": "nɔ́ɔŋ-sǎaw"
      },
      {
        "th": "อยู่",
        "ph": "yùu"
      }
    ],
    "hint": "Build \"He is partner of older-sister [of] me\" using เป็น before the noun แฟน.",
    "explanation": "Thai 3 uses เป็น (bpen) before nouns like แฟน (fɛɛn), and chains possession right-to-left: แฟน ของ พี่สาว ผม."
  },
  {
    "id": "pos-5",
    "level": "3",
    "topic": "possessive",
    "mode": "blank",
    "bookRef": "Thai 3 · Lesson 4",
    "english": "I am his/her friend.",
    "speaker": "Female speaker (chǎn)",
    "sentenceBefore": [
      {
        "th": "ฉัน",
        "ph": "chǎn"
      }
    ],
    "sentenceAfter": [
      {
        "th": "เพื่อน",
        "ph": "phɯ̂an"
      },
      {
        "th": "ของ",
        "ph": "khɔ̌ɔŋ"
      },
      {
        "th": "เขา",
        "ph": "khǎw"
      }
    ],
    "correctChoice": {
      "th": "เป็น",
      "ph": "bpen"
    },
    "choices": [
      {
        "th": "เป็น",
        "ph": "bpen"
      },
      {
        "th": "อยู่",
        "ph": "yùu"
      },
      {
        "th": "มี",
        "ph": "mii"
      },
      {
        "th": "ชอบ",
        "ph": "chɔ̂ɔp"
      }
    ],
    "hint": "Which verb means \"to be\" before a noun phrase like เพื่อน ของ เขา?",
    "explanation": "Use เป็น (bpen) to equate a subject with a noun (\"friend of him/her\"). Never use เป็น before adjectives or locations."
  },
  {
    "id": "cmp-1",
    "level": "1",
    "topic": "comparative",
    "mode": "tiles",
    "bookRef": "Thai 1 · Lesson 3",
    "english": "Chiang Mai is smaller than Bangkok.",
    "speaker": "Statement",
    "answer": [
      {
        "th": "เชียงใหม่",
        "ph": "chiaŋ-mài"
      },
      {
        "th": "เล็ก",
        "ph": "lék"
      },
      {
        "th": "กว่า",
        "ph": "gwàa"
      },
      {
        "th": "กรุงเทพฯ",
        "ph": "gruŋ-thêep"
      }
    ],
    "distractors": [
      {
        "th": "เป็น",
        "ph": "bpen"
      },
      {
        "th": "มาก",
        "ph": "mâak"
      }
    ],
    "hint": "Do NOT use เป็น before เล็ก (small). Put กว่า immediately after the adjective.",
    "explanation": "Thai adjectives need no \"is/are\". Pattern: เชียงใหม่ (A) + เล็ก (adj) + กว่า (more than) + กรุงเทพฯ (B)."
  },
  {
    "id": "cmp-2",
    "level": "1",
    "topic": "comparative",
    "mode": "tiles",
    "bookRef": "Thai 1 · Lesson 3",
    "english": "Thai food is spicier than Japanese food.",
    "speaker": "Statement",
    "answer": [
      {
        "th": "อาหารไทย",
        "ph": "aa-hǎan thai"
      },
      {
        "th": "เผ็ด",
        "ph": "phèt"
      },
      {
        "th": "กว่า",
        "ph": "gwàa"
      },
      {
        "th": "อาหารญี่ปุ่น",
        "ph": "aa-hǎan yîi-bpùn"
      }
    ],
    "distractors": [
      {
        "th": "น้อยกว่า",
        "ph": "nɔ́ɔy gwàa"
      },
      {
        "th": "อร่อย",
        "ph": "à-rɔ̀ɔy"
      }
    ],
    "hint": "Place เผ็ด (spicy) between อาหารไทย and กว่า.",
    "explanation": "Follow [Subject A] + เผ็ด (phèt) + กว่า (gwàa) + [Subject B] to say A is spicier than B."
  },
  {
    "id": "cmp-3",
    "level": "1",
    "topic": "comparative",
    "mode": "blank",
    "bookRef": "Thai 1 · Lesson 3",
    "english": "English is easier than Thai.",
    "speaker": "Statement",
    "sentenceBefore": [
      {
        "th": "ภาษาอังกฤษ",
        "ph": "phaa-sǎa aŋ-grìt"
      },
      {
        "th": "ง่าย",
        "ph": "ŋâay"
      }
    ],
    "sentenceAfter": [
      {
        "th": "ภาษาไทย",
        "ph": "phaa-sǎa thai"
      }
    ],
    "correctChoice": {
      "th": "กว่า",
      "ph": "gwàa"
    },
    "choices": [
      {
        "th": "กว่า",
        "ph": "gwàa"
      },
      {
        "th": "ที่สุด",
        "ph": "thîi-sùt"
      },
      {
        "th": "มากกว่า",
        "ph": "mâak gwàa"
      },
      {
        "th": "เป็น",
        "ph": "bpen"
      }
    ],
    "hint": "After a single adjective like ง่าย (easy), use the plain comparative marker.",
    "explanation": "Use กว่า (gwàa) alone after adjectives (ง่าย กว่า, \"easier than\"). มากกว่า is used with verbs/nouns, and ที่สุด means \"the most\"."
  },
  {
    "id": "cmp-4",
    "level": "1",
    "topic": "comparative",
    "mode": "tiles",
    "bookRef": "Thai 1 · Lesson 3",
    "english": "I prefer reading books to watching TV.",
    "speaker": "Male speaker (phǒm)",
    "answer": [
      {
        "th": "ผม",
        "ph": "phǒm"
      },
      {
        "th": "ชอบ",
        "ph": "chɔ̂ɔp"
      },
      {
        "th": "อ่าน",
        "ph": "àan"
      },
      {
        "th": "หนังสือ",
        "ph": "nǎŋ-sɯ̌ɯ"
      },
      {
        "th": "มากกว่า",
        "ph": "mâak gwàa"
      },
      {
        "th": "ดู",
        "ph": "duu"
      },
      {
        "th": "ทีวี",
        "ph": "thii-wii"
      }
    ],
    "distractors": [
      {
        "th": "น้อยกว่า",
        "ph": "nɔ́ɔy gwàa"
      },
      {
        "th": "กว่า",
        "ph": "gwàa"
      }
    ],
    "hint": "Literally: \"I like reading books more-than watching TV.\" Use มากกว่า between the two activities.",
    "explanation": "When comparing two activities after ชอบ (chɔ̂ɔp), place มากกว่า (mâak gwàa, \"more than / rather than\") between them."
  },
  {
    "id": "cmp-5",
    "level": "1",
    "topic": "comparative",
    "mode": "blank",
    "bookRef": "Thai 1 · Lesson 3",
    "english": "I drink less coffee than my friend.",
    "speaker": "Male speaker (phǒm)",
    "sentenceBefore": [
      {
        "th": "ผม",
        "ph": "phǒm"
      },
      {
        "th": "ดื่ม",
        "ph": "dɯ̀ɯm"
      },
      {
        "th": "กาแฟ",
        "ph": "gaa-fɛɛ"
      }
    ],
    "sentenceAfter": [
      {
        "th": "เพื่อน",
        "ph": "phɯ̂an"
      },
      {
        "th": "ของ",
        "ph": "khɔ̌ɔŋ"
      },
      {
        "th": "ผม",
        "ph": "phǒm"
      }
    ],
    "correctChoice": {
      "th": "น้อยกว่า",
      "ph": "nɔ́ɔy gwàa"
    },
    "choices": [
      {
        "th": "น้อยกว่า",
        "ph": "nɔ́ɔy gwàa"
      },
      {
        "th": "มากกว่า",
        "ph": "mâak gwàa"
      },
      {
        "th": "กว่า",
        "ph": "gwàa"
      },
      {
        "th": "น้อยที่สุด",
        "ph": "nɔ́ɔy thîi-sùt"
      }
    ],
    "hint": "Which comparative phrase means \"less than / fewer than\" after an object noun?",
    "explanation": "น้อยกว่า (nɔ́ɔy gwàa) means \"less than\" or \"fewer than\" and follows the object กาแฟ (gaa-fɛɛ)."
  },
  {
    "id": "cmp-6",
    "level": "1",
    "topic": "comparative",
    "mode": "tiles",
    "bookRef": "Thai 1 · Lesson 3",
    "english": "Your house is bigger than mine.",
    "speaker": "Male speaker (phǒm)",
    "answer": [
      {
        "th": "บ้าน",
        "ph": "bâan"
      },
      {
        "th": "ของ",
        "ph": "khɔ̌ɔŋ"
      },
      {
        "th": "คุณ",
        "ph": "khun"
      },
      {
        "th": "ใหญ่",
        "ph": "yài"
      },
      {
        "th": "กว่า",
        "ph": "gwàa"
      },
      {
        "th": "ของ",
        "ph": "khɔ̌ɔŋ"
      },
      {
        "th": "ผม",
        "ph": "phǒm"
      }
    ],
    "distractors": [
      {
        "th": "เป็น",
        "ph": "bpen"
      },
      {
        "th": "เล็ก",
        "ph": "lék"
      }
    ],
    "hint": "Combine possessive order (บ้าน ของ คุณ) + ใหญ่ กว่า + ของ ผม (\"mine\").",
    "explanation": "Notice ของ ผม (khɔ̌ɔŋ phǒm) means \"mine\", so you don't have to repeat บ้าน at the end!"
  },
  {
    "id": "shp-1",
    "level": "1",
    "topic": "shopping",
    "mode": "tiles",
    "bookRef": "Thai 1 · Lesson 4",
    "english": "How much are the shoes?",
    "speaker": "Polite male customer (khráp)",
    "answer": [
      {
        "th": "รองเท้า",
        "ph": "rɔɔŋ-tháaw"
      },
      {
        "th": "เท่าไหร่",
        "ph": "thâw-rài"
      },
      {
        "th": "ครับ",
        "ph": "khráp"
      }
    ],
    "distractors": [
      {
        "th": "กี่",
        "ph": "gìi"
      },
      {
        "th": "บาท",
        "ph": "bàat"
      }
    ],
    "hint": "Put the item first, then เท่าไหร่ (how much), and end with ครับ.",
    "explanation": "Ask prices with [Item] + เท่าไหร่ (thâw-rài). Do not include บาท (bàat) or กี่ (gìi) in the question."
  },
  {
    "id": "shp-2",
    "level": "1",
    "topic": "shopping",
    "mode": "tiles",
    "bookRef": "Thai 1 · Lesson 4",
    "english": "Can you give me a discount, please?",
    "speaker": "Polite female customer (khá)",
    "answer": [
      {
        "th": "ลด",
        "ph": "lót"
      },
      {
        "th": "หน่อย",
        "ph": "nɔ̀ɔy"
      },
      {
        "th": "ได้ไหม",
        "ph": "dâay mǎi"
      },
      {
        "th": "คะ",
        "ph": "khá"
      }
    ],
    "distractors": [
      {
        "th": "ค่ะ",
        "ph": "khà"
      },
      {
        "th": "เอา",
        "ph": "aw"
      }
    ],
    "hint": "Start with ลด (discount) + หน่อย (a little / please) + ได้ไหม (can you?), ending with the question particle คะ.",
    "explanation": "หน่อย (nɔ̀ɔy) softens requests like \"please\", and female speakers use rising คะ (khá) for questions (not falling ค่ะ khà)."
  },
  {
    "id": "shp-3",
    "level": "1",
    "topic": "shopping",
    "mode": "blank",
    "bookRef": "Thai 1 · Lesson 4",
    "english": "The shirt is 135 Baht.",
    "speaker": "Female seller (khà)",
    "sentenceBefore": [
      {
        "th": "เสื้อ",
        "ph": "sɯ̂a"
      },
      {
        "th": "หนึ่งร้อยสามสิบห้า",
        "ph": "nɯ̀ŋ-rɔ́ɔy-sǎam-sìp-hâa"
      }
    ],
    "sentenceAfter": [
      {
        "th": "ค่ะ",
        "ph": "khà"
      }
    ],
    "correctChoice": {
      "th": "บาท",
      "ph": "bàat"
    },
    "choices": [
      {
        "th": "บาท",
        "ph": "bàat"
      },
      {
        "th": "เท่าไหร่",
        "ph": "thâw-rài"
      },
      {
        "th": "ลด",
        "ph": "lót"
      },
      {
        "th": "ตัว",
        "ph": "dtua"
      }
    ],
    "hint": "Which currency unit goes right after the price number?",
    "explanation": "State prices as [Item] + [Number] + บาท (bàat) + [Polite Particle]."
  },
  {
    "id": "shp-4",
    "level": "1",
    "topic": "shopping",
    "mode": "tiles",
    "bookRef": "Thai 1 · Lesson 4",
    "english": "I won't take the glasses.",
    "speaker": "Polite female customer (chǎn / khà)",
    "answer": [
      {
        "th": "ฉัน",
        "ph": "chǎn"
      },
      {
        "th": "ไม่",
        "ph": "mâi"
      },
      {
        "th": "เอา",
        "ph": "aw"
      },
      {
        "th": "แว่นตา",
        "ph": "wɛ̂ɛn-dtaa"
      },
      {
        "th": "ค่ะ",
        "ph": "khà"
      }
    ],
    "distractors": [
      {
        "th": "ไม่ได้",
        "ph": "mâi dâay"
      },
      {
        "th": "ลด",
        "ph": "lót"
      }
    ],
    "hint": "Negate the verb เอา (to take) by placing ไม่ directly before it.",
    "explanation": "Use ไม่ เอา (mâi aw, \"won't take / don't want\") before the item แว่นตา (wɛ̂ɛn-dtaa), ending with statement particle ค่ะ."
  },
  {
    "id": "shp-5",
    "level": "1",
    "topic": "shopping",
    "mode": "blank",
    "bookRef": "Thai 1 · Lesson 4",
    "english": "How much is it altogether?",
    "speaker": "Male customer (khráp)",
    "sentenceBefore": [],
    "sentenceAfter": [
      {
        "th": "เท่าไหร่",
        "ph": "thâw-rài"
      },
      {
        "th": "ครับ",
        "ph": "khráp"
      }
    ],
    "correctChoice": {
      "th": "ทั้งหมด",
      "ph": "tháŋ-mòt"
    },
    "choices": [
      {
        "th": "ทั้งหมด",
        "ph": "tháŋ-mòt"
      },
      {
        "th": "ลดอีก",
        "ph": "lót ìik"
      },
      {
        "th": "ตอนนี้",
        "ph": "dtɔɔn-níi"
      },
      {
        "th": "ข้างๆ",
        "ph": "khâaŋ-khâaŋ"
      }
    ],
    "hint": "Which word means \"all / altogether\" before เท่าไหร่?",
    "explanation": "ทั้งหมด เท่าไหร่ ครับ (tháŋ-mòt thâw-rài khráp) is the standard phrase for asking the total at checkout or a restaurant."
  },
  {
    "id": "spa-1",
    "level": "1",
    "topic": "spatial",
    "mode": "tiles",
    "bookRef": "Thai 1 · Lesson 5",
    "english": "Where is the hospital?",
    "speaker": "Polite male speaker (khráp)",
    "answer": [
      {
        "th": "โรงพยาบาล",
        "ph": "rooŋ-phá-yaa-baan"
      },
      {
        "th": "อยู่",
        "ph": "yùu"
      },
      {
        "th": "ที่ไหน",
        "ph": "thîi-nǎi"
      },
      {
        "th": "ครับ",
        "ph": "khráp"
      }
    ],
    "distractors": [
      {
        "th": "เป็น",
        "ph": "bpen"
      },
      {
        "th": "อะไร",
        "ph": "à-rai"
      }
    ],
    "hint": "Always use อยู่ (to be located) — never เป็น — before ที่ไหน (where).",
    "explanation": "Location questions follow [Subject] + อยู่ (yùu) + ที่ไหน (thîi-nǎi)."
  },
  {
    "id": "spa-2",
    "level": "1",
    "topic": "spatial",
    "mode": "tiles",
    "bookRef": "Thai 1 · Lesson 5",
    "english": "The market is opposite the police station.",
    "speaker": "Polite male speaker (khráp)",
    "answer": [
      {
        "th": "ตลาด",
        "ph": "dtà-làat"
      },
      {
        "th": "อยู่",
        "ph": "yùu"
      },
      {
        "th": "ตรงข้าม",
        "ph": "dtroŋ-khâam"
      },
      {
        "th": "กับ",
        "ph": "gàp"
      },
      {
        "th": "สถานีตำรวจ",
        "ph": "sà-thǎa-nii dtam-rùat"
      },
      {
        "th": "ครับ",
        "ph": "khráp"
      }
    ],
    "distractors": [
      {
        "th": "ข้างๆ",
        "ph": "khâaŋ-khâaŋ"
      },
      {
        "th": "ที่ไหน",
        "ph": "thîi-nǎi"
      }
    ],
    "hint": "Place อยู่ ตรงข้าม กับ between the market and the police station.",
    "explanation": "ตรงข้าม กับ (dtroŋ-khâam gàp) means \"opposite to\" and follows the location verb อยู่ (yùu)."
  },
  {
    "id": "spa-3",
    "level": "1",
    "topic": "spatial",
    "mode": "blank",
    "bookRef": "Thai 1 · Lesson 5",
    "english": "The church is next to the coffee shop.",
    "speaker": "Statement",
    "sentenceBefore": [
      {
        "th": "โบสถ์",
        "ph": "bòot"
      },
      {
        "th": "อยู่",
        "ph": "yùu"
      }
    ],
    "sentenceAfter": [
      {
        "th": "ร้านกาแฟ",
        "ph": "ráan gaa-fɛɛ"
      }
    ],
    "correctChoice": {
      "th": "ข้างๆ",
      "ph": "khâaŋ-khâaŋ"
    },
    "choices": [
      {
        "th": "ข้างๆ",
        "ph": "khâaŋ-khâaŋ"
      },
      {
        "th": "ตรงข้าม",
        "ph": "dtroŋ-khâam"
      },
      {
        "th": "ไกล",
        "ph": "glai"
      },
      {
        "th": "ข้างหลัง",
        "ph": "khâaŋ-lǎŋ"
      }
    ],
    "hint": "Which preposition uses the repetition mark ๆ to mean \"next to / beside\"?",
    "explanation": "ข้างๆ (khâaŋ-khâaŋ) means \"next to\". The Thai symbol ๆ repeats the preceding syllable."
  },
  {
    "id": "spa-4",
    "level": "2",
    "topic": "spatial",
    "mode": "tiles",
    "bookRef": "Thai 2 · Lesson 5",
    "english": "There are 3 cats on the chair.",
    "speaker": "Existential sentence",
    "answer": [
      {
        "th": "บน",
        "ph": "bon"
      },
      {
        "th": "เก้าอี้",
        "ph": "gâw-îi"
      },
      {
        "th": "มี",
        "ph": "mii"
      },
      {
        "th": "แมว",
        "ph": "mɛɛw"
      },
      {
        "th": "สาม",
        "ph": "sǎam"
      },
      {
        "th": "ตัว",
        "ph": "dtua"
      }
    ],
    "distractors": [
      {
        "th": "ใต้",
        "ph": "dtâay"
      },
      {
        "th": "อัน",
        "ph": "an"
      }
    ],
    "hint": "Start with \"On the chair\" (บน เก้าอี้), then มี (there are), then \"cats 3 [animal-classifier]\".",
    "explanation": "Thai 2 uses [Preposition + Place] + มี (mii) + [Noun + Number + Classifier]. Animals take ตัว (dtua)."
  },
  {
    "id": "spa-5",
    "level": "2",
    "topic": "spatial",
    "mode": "blank",
    "bookRef": "Thai 2 · Lesson 5",
    "english": "There are 4 bags under the table.",
    "speaker": "Existential sentence",
    "sentenceBefore": [],
    "sentenceAfter": [
      {
        "th": "โต๊ะ",
        "ph": "dtó"
      },
      {
        "th": "มี",
        "ph": "mii"
      },
      {
        "th": "กระเป๋า",
        "ph": "grà-bpǎw"
      },
      {
        "th": "สี่",
        "ph": "sìi"
      },
      {
        "th": "ใบ",
        "ph": "bai"
      }
    ],
    "correctChoice": {
      "th": "ใต้",
      "ph": "dtâay"
    },
    "choices": [
      {
        "th": "ใต้",
        "ph": "dtâay"
      },
      {
        "th": "บน",
        "ph": "bon"
      },
      {
        "th": "ใน",
        "ph": "nai"
      },
      {
        "th": "ข้างหน้า",
        "ph": "khâaŋ-nâa"
      }
    ],
    "hint": "Which preposition means \"under\"?",
    "explanation": "ใต้ (dtâay) means \"under\". Notice bags and containers use the classifier ใบ (bai)."
  },
  {
    "id": "fod-1",
    "level": "2",
    "topic": "food",
    "mode": "tiles",
    "bookRef": "Thai 2 · Lesson 1",
    "english": "I would like Pad Thai without vegetables.",
    "speaker": "Polite male customer (phǒm / khráp)",
    "answer": [
      {
        "th": "ผม",
        "ph": "phǒm"
      },
      {
        "th": "เอา",
        "ph": "aw"
      },
      {
        "th": "ผัดไทย",
        "ph": "phàt-thai"
      },
      {
        "th": "ไม่ใส่",
        "ph": "mâi sài"
      },
      {
        "th": "ผัก",
        "ph": "phàk"
      },
      {
        "th": "ครับ",
        "ph": "khráp"
      }
    ],
    "distractors": [
      {
        "th": "ใส่",
        "ph": "sài"
      },
      {
        "th": "จาน",
        "ph": "jaan"
      }
    ],
    "hint": "State the dish (ผัดไทย) first, then ไม่ใส่ (without / don't add) + ผัก.",
    "explanation": "Customization goes right after the dish: เอา ผัดไทย ไม่ใส่ ผัก ครับ (mâi sài = without / don't add)."
  },
  {
    "id": "fod-2",
    "level": "2",
    "topic": "food",
    "mode": "tiles",
    "bookRef": "Thai 2 · Lesson 1",
    "english": "I would like 2 plates of plain rice.",
    "speaker": "Polite male customer (phǒm / khráp)",
    "answer": [
      {
        "th": "ผม",
        "ph": "phǒm"
      },
      {
        "th": "ขอ",
        "ph": "khɔ̌ɔ"
      },
      {
        "th": "ข้าวเปล่า",
        "ph": "khâaw-bplàaw"
      },
      {
        "th": "สอง",
        "ph": "sɔ̌ɔŋ"
      },
      {
        "th": "จาน",
        "ph": "jaan"
      },
      {
        "th": "ครับ",
        "ph": "khráp"
      }
    ],
    "distractors": [
      {
        "th": "ถ้วย",
        "ph": "thûay"
      },
      {
        "th": "แก้ว",
        "ph": "gɛ̂ɛw"
      }
    ],
    "hint": "Order goes Noun (ข้าวเปล่า) + Number (สอง) + Plate Classifier (จาน).",
    "explanation": "Thai always puts the classifier after the number: ข้าวเปล่า (rice) + สอง (2) + จาน (jaan, plate)."
  },
  {
    "id": "fod-3",
    "level": "2",
    "topic": "food",
    "mode": "blank",
    "bookRef": "Thai 2 · Lesson 1",
    "english": "I would like 3 bowls of spicy and sour shrimp soup.",
    "speaker": "Polite male customer (phǒm / khráp)",
    "sentenceBefore": [
      {
        "th": "ผม",
        "ph": "phǒm"
      },
      {
        "th": "เอา",
        "ph": "aw"
      },
      {
        "th": "ต้มยำกุ้ง",
        "ph": "dtôm-yam gûŋ"
      },
      {
        "th": "สาม",
        "ph": "sǎam"
      }
    ],
    "sentenceAfter": [
      {
        "th": "ครับ",
        "ph": "khráp"
      }
    ],
    "correctChoice": {
      "th": "ถ้วย",
      "ph": "thûay"
    },
    "choices": [
      {
        "th": "ถ้วย",
        "ph": "thûay"
      },
      {
        "th": "จาน",
        "ph": "jaan"
      },
      {
        "th": "แก้ว",
        "ph": "gɛ̂ɛw"
      },
      {
        "th": "ชิ้น",
        "ph": "chín"
      }
    ],
    "hint": "Soups like ต้มยำ (dtôm-yam) are served in bowls, not plates or glasses.",
    "explanation": "Use ถ้วย (thûay, bowl) for soups and curries, จาน (jaan) for plated dishes, and แก้ว (gɛ̂ɛw) for cold drinks."
  },
  {
    "id": "fod-4",
    "level": "2",
    "topic": "food",
    "mode": "tiles",
    "bookRef": "Thai 2 · Lesson 2",
    "english": "I would like 2 glasses of tea without milk.",
    "speaker": "Polite female customer (chǎn / khà)",
    "answer": [
      {
        "th": "ฉัน",
        "ph": "chǎn"
      },
      {
        "th": "ขอ",
        "ph": "khɔ̌ɔ"
      },
      {
        "th": "ชา",
        "ph": "chaa"
      },
      {
        "th": "ไม่ใส่",
        "ph": "mâi sài"
      },
      {
        "th": "นม",
        "ph": "nom"
      },
      {
        "th": "สอง",
        "ph": "sɔ̌ɔŋ"
      },
      {
        "th": "แก้ว",
        "ph": "gɛ̂ɛw"
      },
      {
        "th": "ค่ะ",
        "ph": "khà"
      }
    ],
    "distractors": [
      {
        "th": "ขวด",
        "ph": "khùat"
      },
      {
        "th": "น้ำแข็ง",
        "ph": "náam-khɛ̌ɛŋ"
      }
    ],
    "hint": "Put \"tea without milk\" (ชา ไม่ใส่ นม) before the quantity + glass classifier (สอง แก้ว).",
    "explanation": "Modifers (ไม่ใส่ นม, \"without milk\") stay attached to the drink (ชา), and Number + Classifier (สอง แก้ว) come right after."
  },
  {
    "id": "fod-5",
    "level": "2",
    "topic": "food",
    "mode": "blank",
    "bookRef": "Thai 2 · Lesson 1",
    "english": "Do you have any tables available?",
    "speaker": "Polite male customer (khráp)",
    "sentenceBefore": [
      {
        "th": "คุณ",
        "ph": "khun"
      },
      {
        "th": "มี",
        "ph": "mii"
      },
      {
        "th": "โต๊ะ",
        "ph": "dtó"
      },
      {
        "th": "ว่าง",
        "ph": "wâaŋ"
      }
    ],
    "sentenceAfter": [
      {
        "th": "ครับ",
        "ph": "khráp"
      }
    ],
    "correctChoice": {
      "th": "ไหม",
      "ph": "mǎi"
    },
    "choices": [
      {
        "th": "ไหม",
        "ph": "mǎi"
      },
      {
        "th": "เท่าไหร่",
        "ph": "thâw-rài"
      },
      {
        "th": "ตัว",
        "ph": "dtua"
      },
      {
        "th": "หน่อย",
        "ph": "nɔ̀ɔy"
      }
    ],
    "hint": "Which question word turns a statement into a Yes/No question?",
    "explanation": "Add ไหม (mǎi) after คุณ มี โต๊ะ ว่าง (\"you have an empty table\") to ask \"Do you have any tables available?\""
  },
  {
    "id": "fod-6",
    "level": "2",
    "topic": "food",
    "mode": "blank",
    "bookRef": "Thai 2 · Lesson 5",
    "english": "I have 2 notebooks.",
    "speaker": "Male speaker (phǒm)",
    "sentenceBefore": [
      {
        "th": "ผม",
        "ph": "phǒm"
      },
      {
        "th": "มี",
        "ph": "mii"
      },
      {
        "th": "สมุด",
        "ph": "sà-mùt"
      },
      {
        "th": "สอง",
        "ph": "sɔ̌ɔŋ"
      }
    ],
    "sentenceAfter": [],
    "correctChoice": {
      "th": "เล่ม",
      "ph": "lêm"
    },
    "choices": [
      {
        "th": "เล่ม",
        "ph": "lêm"
      },
      {
        "th": "ใบ",
        "ph": "bai"
      },
      {
        "th": "แผ่น",
        "ph": "phɛ̀ɛn"
      },
      {
        "th": "อัน",
        "ph": "an"
      }
    ],
    "hint": "Books, notebooks, and knives share this specific classifier.",
    "explanation": "Use เล่ม (lêm) for books and notebooks (สมุด sà-mùt). ใบ (bai) is for bags/papers/containers, and แผ่น (phɛ̀ɛn) is for flat sheets."
  },
  {
    "id": "tim-1",
    "level": "1",
    "topic": "routines",
    "mode": "tiles",
    "bookRef": "Thai 1 · Lesson 2",
    "english": "Normally, I exercise.",
    "speaker": "Polite male speaker (phǒm / khráp)",
    "answer": [
      {
        "th": "ปกติ",
        "ph": "bpòk-gà-dtì"
      },
      {
        "th": "ผม",
        "ph": "phǒm"
      },
      {
        "th": "ออกกำลังกาย",
        "ph": "ɔ̀ɔk-gam-laŋ-gaay"
      },
      {
        "th": "ครับ",
        "ph": "khráp"
      }
    ],
    "distractors": [
      {
        "th": "กำลัง",
        "ph": "gam-laŋ"
      },
      {
        "th": "จะ",
        "ph": "jà"
      }
    ],
    "hint": "Place ปกติ (normally) first, followed by subject + verb. Do not add future จะ or continuous กำลัง.",
    "explanation": "Habitual routines start with ปกติ (bpòk-gà-dtì) and use the base verb ออกกำลังกาย without tense markers."
  },
  {
    "id": "tim-2",
    "level": "3",
    "topic": "routines",
    "mode": "tiles",
    "bookRef": "Thai 3 · Lesson 2",
    "english": "I study Thai 3 days per week.",
    "speaker": "Polite male speaker (phǒm / khráp)",
    "answer": [
      {
        "th": "ผม",
        "ph": "phǒm"
      },
      {
        "th": "เรียนภาษาไทย",
        "ph": "rian phaa-sǎa thai"
      },
      {
        "th": "อาทิตย์",
        "ph": "aa-thít"
      },
      {
        "th": "ละ",
        "ph": "lá"
      },
      {
        "th": "สาม",
        "ph": "sǎam"
      },
      {
        "th": "วัน",
        "ph": "wan"
      },
      {
        "th": "ครับ",
        "ph": "khráp"
      }
    ],
    "distractors": [
      {
        "th": "ชั่วโมง",
        "ph": "chûa-mooŋ"
      },
      {
        "th": "ทุก",
        "ph": "thúk"
      }
    ],
    "hint": "For \"per week\", put อาทิตย์ (week) + ละ (per) before 3 days (สาม วัน).",
    "explanation": "Frequency pattern: [Time Unit] + ละ (lá) + [Number] + [Time Unit] → อาทิตย์ ละ 3 วัน (\"3 days per week\")."
  },
  {
    "id": "tim-3",
    "level": "3",
    "topic": "routines",
    "mode": "blank",
    "bookRef": "Thai 3 · Lesson 2",
    "english": "I study Thai from Monday to Friday.",
    "speaker": "Male speaker (phǒm)",
    "sentenceBefore": [
      {
        "th": "ผม",
        "ph": "phǒm"
      },
      {
        "th": "เรียนภาษาไทย",
        "ph": "rian phaa-sǎa thai"
      }
    ],
    "sentenceAfter": [
      {
        "th": "วันจันทร์",
        "ph": "wan-jan"
      },
      {
        "th": "ถึง",
        "ph": "thɯ̌ŋ"
      },
      {
        "th": "วันศุกร์",
        "ph": "wan-sùk"
      }
    ],
    "correctChoice": {
      "th": "ตั้งแต่",
      "ph": "dtâŋ-dtɛ̀ɛ"
    },
    "choices": [
      {
        "th": "ตั้งแต่",
        "ph": "dtâŋ-dtɛ̀ɛ"
      },
      {
        "th": "ก่อน",
        "ph": "gɔ̀ɔn"
      },
      {
        "th": "หลัง",
        "ph": "lǎŋ"
      },
      {
        "th": "ทุก",
        "ph": "thúk"
      }
    ],
    "hint": "Which word pairs with ถึง (thɯ̌ŋ, \"to/until\") to mean \"from\"?",
    "explanation": "Pair ตั้งแต่ (dtâŋ-dtɛ̀ɛ, \"from/since\") with ถึง (thɯ̌ŋ, \"to/until\") for any day or time range."
  },
  {
    "id": "tim-4",
    "level": "3",
    "topic": "routines",
    "mode": "tiles",
    "bookRef": "Thai 3 · Lesson 1",
    "english": "What do you do before studying Thai?",
    "speaker": "Polite female speaker (khá)",
    "answer": [
      {
        "th": "ก่อน",
        "ph": "gɔ̀ɔn"
      },
      {
        "th": "เรียนภาษาไทย",
        "ph": "rian phaa-sǎa thai"
      },
      {
        "th": "คุณ",
        "ph": "khun"
      },
      {
        "th": "ทำ",
        "ph": "tham"
      },
      {
        "th": "อะไร",
        "ph": "à-rai"
      },
      {
        "th": "คะ",
        "ph": "khá"
      }
    ],
    "distractors": [
      {
        "th": "หลัง",
        "ph": "lǎŋ"
      },
      {
        "th": "ค่ะ",
        "ph": "khà"
      }
    ],
    "hint": "Put \"before studying Thai\" (ก่อน เรียนภาษาไทย) at the start of the question, and end with คะ.",
    "explanation": "Thai frequently fronts the time clause (ก่อน เรียนภาษาไทย) before asking คุณ ทำ อะไร คะ (\"what do you do?\")."
  },
  {
    "id": "tim-5",
    "level": "3",
    "topic": "routines",
    "mode": "blank",
    "bookRef": "Thai 3 · Lesson 1",
    "english": "Normally, how many hours do you work?",
    "speaker": "Polite female speaker (khá)",
    "sentenceBefore": [
      {
        "th": "ปกติ",
        "ph": "bpòk-gà-dtì"
      },
      {
        "th": "คุณ",
        "ph": "khun"
      },
      {
        "th": "ทำงาน",
        "ph": "tham-ŋaan"
      }
    ],
    "sentenceAfter": [
      {
        "th": "ชั่วโมง",
        "ph": "chûa-mooŋ"
      },
      {
        "th": "คะ",
        "ph": "khá"
      }
    ],
    "correctChoice": {
      "th": "กี่",
      "ph": "gìi"
    },
    "choices": [
      {
        "th": "กี่",
        "ph": "gìi"
      },
      {
        "th": "เท่าไหร่",
        "ph": "thâw-rài"
      },
      {
        "th": "อะไร",
        "ph": "à-rai"
      },
      {
        "th": "ละ",
        "ph": "lá"
      }
    ],
    "hint": "Which question word means \"how many\" before a unit like ชั่วโมง (hours)?",
    "explanation": "Use กี่ (gìi, \"how many\") right before classifiers or time units such as ชั่วโมง (chûa-mooŋ) and วัน (wan)."
  },
  {
    "id": "tim-6",
    "level": "3",
    "topic": "routines",
    "mode": "tiles",
    "bookRef": "Thai 3 · Lesson 1",
    "english": "Wait a minute, please (spoken).",
    "speaker": "Casual polite phrase",
    "answer": [
      {
        "th": "รอ",
        "ph": "rɔɔ"
      },
      {
        "th": "แป๊บนึง",
        "ph": "bpɛ́ɛp-nɯŋ"
      }
    ],
    "distractors": [
      {
        "th": "สักครู่",
        "ph": "sàk-khrûu"
      },
      {
        "th": "ตอนนี้",
        "ph": "dtɔɔn-níi"
      },
      {
        "th": "เดี๋ยวนี้",
        "ph": "dǐaw-níi"
      }
    ],
    "hint": "Start with รอ (to wait) and pick the spoken/casual word for \"a moment\" (not formal สักครู่).",
    "explanation": "รอ แป๊บนึง (rɔɔ bpɛ́ɛp-nɯŋ) is the everyday spoken way to say \"wait a moment\", whereas รอ สักครู่ (rɔɔ sàk-khrûu) is formal."
  }
];
