export interface LessonChecklistItem {
  readonly id: string
  readonly criterion: string
  // Omitted when the criterion can be demonstrated in text.
  readonly evidence?: 'listening' | 'speaking' | 'interaction'
}

export interface Lesson {
  readonly id: string
  readonly title: string
  readonly objective: string
  readonly vocabulary: string
  readonly grammar: string
  readonly teachingNotes?: string
  readonly prerequisiteIds: readonly string[]
  readonly cefrAlignment: string
  readonly checklist: readonly LessonChecklistItem[]
}

export interface CatalogLesson extends Lesson {
  readonly language: string
  readonly level: string
}

const lessonCatalog: readonly {
  language: string
  level: string
  lessons: readonly Lesson[]
}[] = [
  {
    language: 'es',
    level: 'A1',
    lessons: [
      {
        id: 'es-a1-001',
        title: 'Greetings and personal introductions',
        objective:
          'Exchange greetings and basic personal information with a supportive interlocutor.',
        vocabulary: 'Greetings, names, countries, nationalities, languages, occupations.',
        grammar:
          'Present ser, llamarse, subject pronouns and basic subject omission; qué, cómo, de dónde; simple negation.',
        teachingNotes:
          'Briefly introduce the Spanish alphabet, the names and usual sounds of its letters, and the five vowel sounds. Explain that stress makes one syllable stand out: words ending in a vowel, n, or s usually take stress on the next-to-last syllable (HO-la), and most other words take stress on the last (ha-BLAR). Show how a written accent can mark an exception (a-DIÓS).',
        prerequisiteIds: [],
        cefrAlignment: 'A1 basic social interaction and exchange of personal details.',
        checklist: [
          {
            id: 'alphabet-and-stress',
            criterion:
              'Recognize Spanish letter names and common sounds, including the five vowels. Find the stressed syllable in familiar words using the ending or written accent.',
          },
          {
            id: 'greet-appropriately',
            criterion:
              'Open a short exchange with a greeting suited to a familiar or polite situation.',
            evidence: 'interaction',
          },
          {
            id: 'exchange-personal-details',
            criterion:
              'Ask and answer simple questions about names, origin, and occupation, and say a nationality or language. Use ser and llamarse, simple negation, and omit the subject where natural.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-a1-002',
        title: 'Exchanging and checking contact details',
        objective: 'Supply and check simple identifying information in a short spoken exchange.',
        vocabulary: 'Alphabet names, numbers, age, telephone, email, address.',
        grammar: 'Tener for age; basic interrogatives and confirmation patterns.',
        prerequisiteIds: [],
        cefrAlignment: 'A1 supported oral exchange of personal information.',
        checklist: [
          {
            id: 'spell-a-name',
            criterion:
              'Spell a familiar name aloud using Spanish letter names.',
            evidence: 'speaking',
          },
          {
            id: 'share-contact-details',
            criterion:
              'Ask for and give an age and basic contact details in a supported exchange. Use tener for age and say the numbers in a phone number or address clearly.',
            evidence: 'interaction',
          },
          {
            id: 'confirm-contact-details',
            criterion:
              'Repeat back a number, email address, or street address and ask whether it is correct.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-a1-003',
        title: 'People, family, and possessions',
        objective: 'Identify familiar people and describe basic characteristics and belongings.',
        vocabulary: 'Family relationships, everyday objects, colors, common physical descriptions.',
        grammar:
          'Definite/indefinite articles; noun gender and plural; adjective agreement; tener; mi/tu/su; basic demonstratives.',
        prerequisiteIds: ['es-a1-001'],
        cefrAlignment:
          'A1 simple descriptions of familiar people and concrete surroundings; basic grammatical range.',
        checklist: [
          {
            id: 'identify-and-describe',
            criterion:
              'Identify a familiar person and describe their relationship, appearance, or belongings. Use articles and match adjectives of color or appearance to noun gender and number.',
            evidence: 'speaking',
          },
          {
            id: 'show-and-identify',
            criterion:
              'Point out familiar people or objects with basic demonstratives in singular and plural.',
            evidence: 'speaking',
          },
          {
            id: 'say-who-owns-it',
            criterion:
              'Say who has an everyday object and whose it is using tener and mi, tu, or su.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-a1-004',
        title: 'Home and immediate surroundings',
        objective: 'Say what exists in a familiar place and where known people or objects are.',
        vocabulary: 'Rooms, furniture, neighborhood places, aquí/allí, cerca/lejos.',
        grammar:
          'Hay versus está/están; en, al lado de, delante de; basic ser for identification and estar for location.',
        prerequisiteIds: ['es-a1-003'],
        cefrAlignment:
          'A1 descriptions of home and immediate surroundings; questions about immediate needs.',
        checklist: [
          {
            id: 'describe-what-exists',
            criterion:
              'Describe a room or neighborhood using hay with familiar furniture and places.',
            evidence: 'speaking',
          },
          {
            id: 'locate-known-things',
            criterion:
              'Identify a person, object, or place with ser and locate it with está or están using en, al lado de, delante de, or aquí/allí.',
            evidence: 'speaking',
          },
          {
            id: 'ask-and-answer-location',
            criterion:
              'Ask where a familiar place is and give a short answer that says whether it is near or far.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-a1-005',
        title: 'Daily routines and time',
        objective: 'Exchange basic information about habitual activities and when they happen.',
        vocabulary: 'Daily actions, days, months, clock times, morning/evening, frequency.',
        grammar:
          'Present indicative regular verbs and frequent irregulars; common reflexive routines; a las, por la mañana; y, luego.',
        prerequisiteIds: [],
        cefrAlignment:
          'A1 familiar questions and short descriptions using basic linear connectors.',
        checklist: [
          {
            id: 'describe-a-routine',
            criterion:
              'Describe a typical day using familiar regular, irregular, and reflexive present-tense verbs. Link at least two actions with y or luego.',
            evidence: 'speaking',
          },
          {
            id: 'ask-when',
            criterion:
              'Ask and answer when an activity happens using a las for a clock time and a phrase such as por la mañana.',
            evidence: 'interaction',
          },
          {
            id: 'express-frequency',
            criterion:
              'Say how often a habit occurs and place a familiar activity on a day or in a month.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-a1-006',
        title: 'Likes and simple choices',
        objective:
          'Express basic likes and dislikes and choose between familiar activities or items.',
        vocabulary: 'Foods, leisure, sports, music, everyday preferences.',
        grammar:
          'Me/te gusta + singular noun or infinitive, gustan + plural noun; también/tampoco; basic querer and preferir.',
        prerequisiteIds: [],
        cefrAlignment: 'A1 simple interaction on very familiar topics with a limited repertoire.',
        checklist: [
          {
            id: 'express-likes',
            criterion:
              'State what you like or dislike using gusta with a singular noun or activity and gustan with plural things, drawing on food, sport, music, or leisure.',
            evidence: 'speaking',
          },
          {
            id: 'ask-and-react',
            criterion:
              'Ask what someone likes with te gusta or te gustan, then respond using también or tampoco where it fits.',
            evidence: 'interaction',
          },
          {
            id: 'choose-an-option',
            criterion:
              'Accept or decline a simple offer and say what you want or prefer using querer or preferir.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-a1-007',
        title: 'Basic purchases and food orders',
        objective:
          'Request familiar goods or food and exchange predictable price and quantity information.',
        vocabulary: 'Menu items, common groceries, prices, basic quantities, por favor, gracias.',
        grammar:
          'Quiero/quería as useful request patterns; cuánto cuesta/cuestan; un/una; basic quantifiers.',
        prerequisiteIds: ['es-a1-002'],
        cefrAlignment: 'A1 concrete immediate needs and very simple purchases.',
        checklist: [
          {
            id: 'order-an-item',
            criterion:
              'Request a familiar menu or grocery item politely with quiero or quería and use un or una where appropriate.',
            evidence: 'interaction',
          },
          {
            id: 'check-price-and-quantity',
            criterion:
              'Ask how much one item or several items cost, understand the stated price, and confirm a simple quantity.',
            evidence: 'interaction',
          },
          {
            id: 'close-the-purchase',
            criterion:
              'Respond to a basic clarification about the order and thank the seller.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-a1-008',
        title: 'Immediate needs and physical states',
        objective: 'State a basic need or physical state and request simple help.',
        vocabulary: 'Hunger, thirst, tiredness, heat/cold, water, restroom, ayuda.',
        grammar:
          'Necesitar + noun/infinitive; tener hambre/sed/frío; estar + common state adjectives; puedo + infinitive as a request pattern.',
        prerequisiteIds: [],
        cefrAlignment: 'A1 familiar expressions for concrete needs and supported interaction.',
        checklist: [
          {
            id: 'state-a-need',
            criterion:
              'Use necesitar with a noun or infinitive to say what you need, such as water or help finding a restroom.',
            evidence: 'speaking',
          },
          {
            id: 'describe-how-you-feel',
            criterion:
              'Use tener for hunger, thirst, or feeling cold, and estar with a familiar state such as feeling tired.',
            evidence: 'speaking',
          },
          {
            id: 'ask-for-help',
            criterion:
              'Make a short request for help or permission with ¿puedo…? and respond to a simple answer.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-a1-009',
        title: 'Notices and predictable information',
        objective: 'Locate and pass on simple facts from short everyday written material.',
        vocabulary: 'Opening hours, dates, signs, destinations, abierto/cerrado, entrada/salida.',
        grammar: 'Recognition of familiar present forms, numbers, and basic time/place phrases.',
        prerequisiteIds: ['es-a1-002'],
        cefrAlignment:
          'A1 reading familiar words and simple sentences; mediation of predictable written information.',
        checklist: [
          {
            id: 'read-a-short-notice',
            criterion:
              'Locate the place, opening hours, date, or destination in a short notice or sign using familiar present forms, numbers, and time and place phrases.',
          },
          {
            id: 'choose-a-relevant-notice',
            criterion:
              'Match a practical need to a simple sign or notice using cues such as abierto, cerrado, entrada, or salida.',
          },
          {
            id: 'relay-the-detail',
            criterion:
              'Pass on a relevant time, date, or destination from a notice in one simple phrase, keeping the details accurate.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-a1-010',
        title: 'Supported exchange and communication repair',
        objective: 'Sustain a short supported exchange and request help when meaning is unclear.',
        vocabulary: 'Greetings, thanks, simple reactions, no entiendo, otra vez, más despacio.',
        grammar: 'Isolated present-tense sentences; y; familiar question patterns.',
        prerequisiteIds: ['es-a1-001'],
        cefrAlignment: 'A1 supported oral interaction and basic communication repair.',
        checklist: [
          {
            id: 'take-a-short-turn',
            criterion:
              'Use a greeting, thanks, or brief reaction and give a simple present-tense reply, linking two details with y where useful.',
            evidence: 'interaction',
          },
          {
            id: 'repair-a-misunderstanding',
            criterion:
              'Signal that you did not understand and ask for repetition, clarification, or slower speech.',
            evidence: 'interaction',
          },
          {
            id: 'keep-the-exchange-going',
            criterion:
              'Ask a familiar follow-up that invites a short response and respond to the clarification you receive.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-a1-011',
        title: 'Familiar words in slow speech',
        objective:
          'Recognize familiar personal details in slow, clear speech and say short phrases about oneself (**audio-dependent**).',
        vocabulary: 'Names, family, origin, home, numbers, familiar activities.',
        grammar: 'Familiar present-tense phrases and simple questions.',
        prerequisiteIds: ['es-a1-001', 'es-a1-002'],
        cefrAlignment:
          'A1 oral reception, simple oral production, and highly supported oral interaction.',
        checklist: [
          {
            id: 'recognize-slow-speech',
            criterion:
              'Identify a name or number and another familiar detail in slow, clear speech, with repetition available.',
            evidence: 'listening',
          },
          {
            id: 'answer-a-familiar-question',
            criterion:
              'Recognize and answer a slow, simple question about family, origin, or a familiar activity using a short present-tense phrase.',
            evidence: 'interaction',
          },
          {
            id: 'say-where-you-live',
            criterion:
              'Say where you live and give one familiar detail about yourself in short phrases.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-a1-012',
        title: 'Sound–spelling foundations',
        objective:
          'Relate familiar spellings to Spanish sounds and pronounce a small repertoire intelligibly with interlocutor support (**audio-dependent** for pronunciation).',
        vocabulary: 'Familiar words illustrating vowels, ñ, r/rr, j/g, c/qu, silent h, and b/v.',
        grammar:
          'Syllables, basic word stress, and recognition of stress cues in familiar spellings.',
        prerequisiteIds: [],
        cefrAlignment: 'A1 phonological control of familiar words and phrases.',
        checklist: [
          {
            id: 'map-letters-to-sounds',
            criterion:
              'Explain what to expect from familiar spellings with the vowels, ñ, r/rr, j/g, c/qu, silent h, and b/v. Recognize seseo and distinction as valid patterns.',
          },
          {
            id: 'locate-word-stress',
            criterion:
              'Divide familiar words into syllables and locate stress using common spelling cues and accent marks.',
          },
          {
            id: 'pronounce-familiar-words',
            criterion:
              'Say a small set of familiar words with intelligible vowels, consonants, and word stress. Repeat when a listener asks.',
            evidence: 'speaking',
          },
        ],
      },
    ],
  },
  {
    language: 'es',
    level: 'A2',
    lessons: [
      {
        id: 'es-a2-001',
        title: 'Background and everyday circumstances',
        objective:
          'Describe living conditions, studies, work, and familiar people in a linked series of simple sentences.',
        vocabulary:
          'Housing, education, jobs, responsibilities, personality, everyday relationships.',
        grammar:
          'Present indicative consolidation; ser/estar in common descriptions; relative que; y, pero, porque; adjective agreement.',
        prerequisiteIds: ['es-a1-003', 'es-a1-005'],
        cefrAlignment:
          'A2 descriptions of background and immediate environment; connected simple production.',
        checklist: [
          {
            id: 'outline-your-circumstances',
            criterion:
              'Link simple present-tense sentences about where you live and what you do at work or in education, including a responsibility.',
            evidence: 'speaking',
          },
          {
            id: 'describe-a-persons-role',
            criterion:
              "Describe a familiar person's role, relationship, or personality using ser/estar as appropriate, adjective agreement, and a short clause with que.",
            evidence: 'speaking',
          },
          {
            id: 'add-reasons-and-contrasts',
            criterion:
              'Connect descriptions with y, pero, and porque to explain a simple reason or contrast.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-a2-002',
        title: 'Completed events and experiences',
        objective:
          'Exchange simple accounts of completed activities and personal experiences with clear time references.',
        vocabulary: 'Trips, weekends, milestones, ayer, la semana pasada, alguna vez.',
        grammar:
          'Pretérito indefinido and pretérito perfecto compuesto; frequent irregulars and participles; regional differences in their distribution.',
        prerequisiteIds: ['es-a1-005'],
        cefrAlignment: 'A2 simple accounts of past activities and basic personal exchanges.',
        checklist: [
          {
            id: 'tell-a-dated-event',
            criterion:
              'Say what happened on a trip, weekend, or milestone and when. Use time cues such as ayer and familiar regular and irregular indefinido forms.',
            evidence: 'speaking',
          },
          {
            id: 'ask-about-experiences',
            criterion:
              'Ask and answer whether someone has ever done something, practicing alguna vez and the perfecto compuesto with common participles.',
            evidence: 'interaction',
          },
          {
            id: 'interpret-regional-tense-choices',
            criterion:
              'Distinguish a dated event from experience up to now using the time frame. Recognize common regional distributions of indefinido and perfecto compuesto.',
          },
        ],
      },
      {
        id: 'es-a2-003',
        title: 'Past habits and simple anecdotes',
        objective:
          'Describe former routines and give a short anecdote distinguishing background from main events.',
        vocabulary:
          'Childhood, school life, earlier living conditions, antes, entonces, de repente.',
        grammar:
          'Pretérito imperfecto, including era/iba/veía; basic contrast with indefinido; cuando; simple sequencing.',
        prerequisiteIds: ['es-a2-002'],
        cefrAlignment:
          'A2 simple descriptions of background and linked accounts of familiar events.',
        checklist: [
          {
            id: 'describe-past-habits',
            criterion:
              'Describe a childhood, school, or living routine with antes and the imperfect, including familiar forms such as era, iba, and veía.',
            evidence: 'speaking',
          },
          {
            id: 'set-the-scene',
            criterion:
              'Use the imperfect for background and cuando with a completed event to show what happened in that setting.',
            evidence: 'speaking',
          },
          {
            id: 'tell-what-happened-next',
            criterion:
              'Tell a short anecdote with completed events in order, using cues such as entonces and de repente where they fit.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-a2-004',
        title: 'Current activities and practical plans',
        objective: 'Explain what is happening now and arrange a near-future activity.',
        vocabulary: 'Appointments, invitations, availability, weather, travel plans.',
        grammar:
          'Estar + gerundio; ir a + infinitive; present for arrangements; tener que/hay que + infinitive.',
        prerequisiteIds: ['es-a1-005', 'es-a1-006'],
        cefrAlignment:
          'A2 routine social exchanges, practical collaboration, and simple explanations of needs.',
        checklist: [
          {
            id: 'say-what-is-happening',
            criterion:
              'Contrast a usual routine in the present with what someone is doing now using estar + gerundio.',
            evidence: 'speaking',
          },
          {
            id: 'propose-a-plan',
            criterion:
              'Arrange a time for an appointment, invitation, or trip using ir a + infinitive or the present for an arrangement.',
            evidence: 'interaction',
          },
          {
            id: 'adjust-the-arrangement',
            criterion:
              'Accept, decline with a reason, or reschedule around availability, weather, or an obligation expressed with tener que or hay que.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-a2-005',
        title: 'Shopping comparisons and service requests',
        objective:
          'Compare familiar goods and complete a routine service exchange, including a simple problem.',
        vocabulary: 'Sizes, materials, prices, accommodation, reservations, replacement, receipt.',
        grammar:
          'Más/menos… que, tan… como, mejor/peor; direct/indirect object pronouns in common patterns; polite request formulas.',
        prerequisiteIds: ['es-a1-007'],
        cefrAlignment: 'A2 routine transactions and direct information exchange.',
        checklist: [
          {
            id: 'compare-service-options',
            criterion:
              'Compare familiar options by price, size, material, or accommodation using más/menos… que, tan… como, and mejor or peor where they fit.',
            evidence: 'speaking',
          },
          {
            id: 'explain-what-needs-changing',
            criterion:
              'Explain a simple purchase or booking issue and specify what needs changing using familiar direct and indirect object pronouns.',
            evidence: 'interaction',
          },
          {
            id: 'settle-the-service-request',
            criterion:
              'Politely request a replacement or receipt, or confirm the details of a corrected reservation.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-a2-006',
        title: 'Directions and practical instructions',
        objective:
          'Ask for and give simple routes, permissions, and instructions for a familiar task.',
        vocabulary: 'Street features, transport, household actions, steps, primero/después.',
        grammar:
          'Common affirmative imperatives; poder; hay que; prohibition patterns such as no se puede; movement prepositions and al/del.',
        prerequisiteIds: ['es-a1-004'],
        cefrAlignment: 'A2 simple instructions and collaboration on practical tasks.',
        checklist: [
          {
            id: 'read-a-route',
            criterion:
              'Follow a short written route through familiar streets or transport stops using movement phrases and recognizing al and del.',
          },
          {
            id: 'give-directions-and-steps',
            criterion:
              'Ask for and give a simple route. Explain a short household task in order with primero or después and common affirmative commands or hay que.',
            evidence: 'interaction',
          },
          {
            id: 'handle-permission-and-rules',
            criterion:
              'Ask or answer permission with poder and identify a simple prohibition such as no se puede.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-a2-007',
        title: 'Health and everyday difficulties',
        objective:
          'Explain a familiar physical problem and understand simple language about an appointment or routine recommendation.',
        vocabulary: 'Body parts, common symptoms, appointments, duration, everyday discomfort.',
        grammar:
          'Doler and indirect object pronouns; estar/tener for symptoms; desde/hace; common advice patterns with infinitives.',
        prerequisiteIds: ['es-a1-008'],
        cefrAlignment: 'A2 immediate personal needs and predictable everyday information exchange.',
        checklist: [
          {
            id: 'describe-symptoms',
            criterion:
              'Say which body part hurts, how you feel, and how long it has lasted using doler with an indirect object pronoun, estar/tener, and desde or hace.',
            evidence: 'speaking',
          },
          {
            id: 'request-an-appointment',
            criterion:
              'Ask for an appointment, state its purpose briefly, and confirm a suitable time.',
            evidence: 'interaction',
          },
          {
            id: 'relay-a-recommendation',
            criterion:
              'Restate the action in a short written everyday recommendation using a familiar advice phrase with an infinitive.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-a2-008',
        title: 'Everyday reading and relaying main points',
        objective: 'Extract predictable details and convey the main point of short everyday texts.',
        vocabulary:
          'Advertisements, menus, schedules, simple instructions, personal correspondence.',
        grammar: 'Recognition of familiar present/past forms, basic connectors, and referents.',
        prerequisiteIds: ['es-a1-009'],
        cefrAlignment:
          'A2 reading short simple texts and mediation of everyday written information.',
        checklist: [
          {
            id: 'find-practical-details',
            criterion:
              'Retrieve the needed price, time, option, or instruction from a short advertisement, menu, schedule, or everyday notice.',
          },
          {
            id: 'interpret-a-message',
            criterion:
              'Identify who sent a short personal message, what happened, and what action is requested using familiar present/past forms, connectors, and referents.',
          },
          {
            id: 'relay-the-main-point',
            criterion:
              'Give a short account of an everyday text, keeping the sender, relevant date, and requested action accurate.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-a2-010',
        title: 'Cooperative exchanges and social conventions',
        objective:
          'Maintain a short practical exchange, expressing a simple view and seeking agreement with support.',
        vocabulary:
          'Suggestions, agreement, disagreement, apologies, address forms, routine courtesy.',
        grammar:
          'Creo que + indicative; podemos + infinitive; ¿qué te parece?; consistent familiar/polite address.',
        prerequisiteIds: ['es-a1-006', 'es-a1-010'],
        cefrAlignment:
          'A2 short social exchanges and mediation of concepts/communication in practical tasks.',
        checklist: [
          {
            id: 'invite-a-preference',
            criterion:
              'Ask what someone prefers or thinks using a phrase such as ¿qué te parece? and keep the form of address consistent with the situation.',
            evidence: 'interaction',
          },
          {
            id: 'suggest-and-react',
            criterion:
              'Make a suggestion with podemos + infinitive, give a simple opinion with creo que + indicative, and respond with courteous agreement or disagreement.',
            evidence: 'interaction',
          },
          {
            id: 'seek-a-compromise',
            criterion:
              'Signal a misunderstanding, apologize where appropriate, and agree on a workable compromise with support.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-a2-011',
        title: 'Clear messages and short oral descriptions',
        objective:
          'Understand short clear announcements and describe familiar circumstances through a series of phrases (**audio-dependent**).',
        vocabulary: 'Transport announcements, shopping, work, family, immediate surroundings.',
        grammar: 'Familiar sentence patterns linked by y, pero, porque.',
        teachingNotes: 'In text, identify the main point and details in a transcript only.',
        prerequisiteIds: ['es-a1-011', 'es-a2-001'],
        cefrAlignment: 'A2 oral reception, short oral production, and routine oral exchanges.',
        checklist: [
          {
            id: 'understand-an-announcement',
            criterion:
              'Identify the main point and a needed detail in a short, clearly spoken transport, shopping, or workplace announcement.',
            evidence: 'listening',
          },
          {
            id: 'describe-familiar-circumstances',
            criterion:
              'Give a short description about work, family, or your surroundings using a series of phrases linked with y, pero, and porque.',
            evidence: 'speaking',
          },
          {
            id: 'request-repetition',
            criterion:
              'Ask for a missed detail to be repeated and confirm it in a short spoken exchange.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-a2-012',
        title: 'Stress and intelligibility in familiar phrases',
        objective:
          'Apply basic stress conventions and make familiar phrases generally intelligible, with occasional repetition (**audio-dependent** for sound).',
        vocabulary: 'Familiar words illustrating diphthongs/hiatus and common stress contrasts.',
        grammar:
          'Word stress, recognition of accent marks as reading cues, and question/statement phrasing.',
        prerequisiteIds: ['es-a1-012'],
        cefrAlignment: 'A2 phonological control with interlocutor collaboration when needed.',
        checklist: [
          {
            id: 'read-stress-and-phrasing',
            criterion:
              'Use accent marks and syllable patterns to locate stress, distinguish familiar diphthongs and hiatus, and mark phrase boundaries.',
          },
          {
            id: 'hear-familiar-contrasts',
            criterion:
              'Distinguish familiar sound or stress contrasts and question versus statement phrasing across common pronunciation variants.',
            evidence: 'listening',
          },
          {
            id: 'produce-clear-short-phrases',
            criterion:
              'Say short questions and statements with intelligible stress and grouping. Repeat where necessary.',
            evidence: 'speaking',
          },
        ],
      },
    ],
  },
  {
    language: 'es',
    level: 'B1',
    lessons: [
      {
        id: 'es-b1-001',
        title: 'Connected narratives and personal change',
        objective:
          'Narrate a familiar experience with background, event sequence, and personal reactions in a connected spoken account.',
        vocabulary: 'Life events, turning points, achievements, setbacks, feelings.',
        grammar:
          'Indefinido/imperfecto/perfecto contrast; pluscuamperfecto indicative for prior events; time connectors and duration expressions.',
        prerequisiteIds: ['es-a2-002', 'es-a2-003'],
        cefrAlignment:
          'B1 accounts of experiences and events; straightforward connected production.',
        checklist: [
          {
            id: 'set-background-and-chronology',
            criterion:
              'Establish the setting and duration of a personal experience with the imperfect and locate an earlier event with the pluperfect.',
            evidence: 'speaking',
          },
          {
            id: 'sequence-events',
            criterion:
              'Tell the main events of a turning point, achievement, or setback with time connectors and appropriate completed-event forms, including the indefinido/perfecto distinction.',
            evidence: 'speaking',
          },
          {
            id: 'explain-personal-impact',
            criterion:
              'Describe feelings and explain how the experience affected someone while keeping the account connected.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-b1-002',
        title: 'Travel problems and practical solutions',
        objective:
          'Resolve a non-routine but familiar travel or service problem through explanation and clarification.',
        vocabulary: 'Delays, lost property, booking errors, repairs, alternatives, refunds.',
        grammar:
          'Past-event explanations; object pronouns and common combinations; conditional request forms such as podría; por/para in common contexts.',
        prerequisiteIds: ['es-a2-005', 'es-a2-010'],
        cefrAlignment: 'B1 handling most travel situations and checking mutual understanding.',
        checklist: [
          {
            id: 'explain-what-went-wrong',
            criterion:
              'Explain a delay, loss, booking error, or similar problem using past forms and por or para to express a cause or purpose where relevant.',
            evidence: 'speaking',
          },
          {
            id: 'request-an-alternative',
            criterion:
              'Use a polite conditional such as podría to ask for a repair, replacement, refund, or alternative. Use common object pronouns to refer back to the item or service.',
            evidence: 'interaction',
          },
          {
            id: 'confirm-the-solution',
            criterion:
              'Ask what an unfamiliar term means and confirm the agreed solution and its practical details.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-b1-003',
        title: 'Opinions with reasons',
        objective:
          'State a view on a familiar subject and support it with reasons and a relevant example.',
        vocabulary: 'Education, work, leisure, community, media, advantages and difficulties.',
        grammar:
          'Creo/pienso que + indicative; porque, por eso, además, sin embargo; common comparative constructions.',
        prerequisiteIds: ['es-a2-010'],
        cefrAlignment:
          'B1 brief reasons and explanations for opinions and plans; connected discussion of familiar matters.',
        checklist: [
          {
            id: 'state-and-support-a-view',
            criterion:
              'State a view on a familiar issue with creo or pienso que, then give a reason and a concrete example using connectors such as porque and además.',
            evidence: 'speaking',
          },
          {
            id: 'compare-implications',
            criterion:
              'Compare advantages or difficulties and connect a consequence to the reasoning with por eso or an equivalent.',
            evidence: 'speaking',
          },
          {
            id: 'respond-to-a-different-view',
            criterion:
              'Acknowledge a different opinion and respond to its specific point using a contrast marker such as sin embargo.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-b1-004',
        title: 'Hopes, recommendations, and reactions',
        objective:
          'Express a wish, recommendation, doubt, or emotional reaction concerning a present or future situation.',
        vocabulary: 'Goals, wellbeing, relationships, concern, satisfaction, uncertainty.',
        grammar:
          'Present subjunctive in frequent patterns: querer que, recomendar que, es importante que, no creo que, ojalá; same-subject infinitive versus different-subject clause.',
        prerequisiteIds: ['es-b1-003'],
        cefrAlignment:
          'B1 expression of hopes, feelings, and opinions using a repertoire of frequent patterns.',
        checklist: [
          {
            id: 'express-hopes-and-reactions',
            criterion:
              'Express a hope with ojalá or querer que and an emotional reaction with a familiar present-subjunctive pattern.',
            evidence: 'speaking',
          },
          {
            id: 'recommend-an-action',
            criterion:
              'Give a recommendation about a familiar concern using recomendar que or es importante que, and distinguish same-subject infinitives from clauses with a different subject.',
            evidence: 'speaking',
          },
          {
            id: 'contrast-belief-and-doubt',
            criterion:
              'Express an asserted belief with the indicative and a doubt with a common pattern such as no creo que + subjunctive.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-b1-005',
        title: 'Plans, predictions, and future conditions',
        objective:
          'Explain future plans and predictions and state when or under what realistic condition they will occur.',
        vocabulary: 'Ambitions, projects, deadlines, likely outcomes, future milestones.',
        grammar:
          'Future indicative; ir a + infinitive contrast; si + present indicative; cuando + present subjunctive for future reference; para que + subjunctive for purpose.',
        prerequisiteIds: ['es-a2-004', 'es-b1-004'],
        cefrAlignment: 'B1 descriptions of ambitions and explanations of plans.',
        checklist: [
          {
            id: 'distinguish-plan-from-prediction',
            criterion:
              'Describe a project or milestone as an intention with ir a + infinitive and use the future indicative to predict a likely outcome.',
            evidence: 'speaking',
          },
          {
            id: 'state-a-real-condition',
            criterion:
              'State a realistic condition linked to a deadline or outcome using si + present indicative and an appropriate result clause.',
            evidence: 'speaking',
          },
          {
            id: 'link-future-time-and-purpose',
            criterion:
              'Connect a planned action to a future event with cuando + subjunctive and explain a purpose with para que + subjunctive.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-b1-006',
        title: 'Instructions and everyday advice',
        objective:
          'Give a usable explanation of a familiar process, including a precaution or recommendation.',
        vocabulary: 'Devices, study routines, practical procedures, common risks and solutions.',
        grammar:
          'Affirmative/negative imperatives with common pronoun placement; conditional for advice; infinitive instructions; sequence and purpose clauses.',
        prerequisiteIds: ['es-a2-006', 'es-b1-004'],
        cefrAlignment:
          'B1 straightforward explanations and practical information exchange on familiar matters.',
        checklist: [
          {
            id: 'explain-a-process',
            criterion:
              'Give usable steps for a familiar device, study routine, or procedure using sequencing, purpose expressions, and affirmative commands or infinitive instructions.',
            evidence: 'speaking',
          },
          {
            id: 'give-a-precaution',
            criterion:
              'Explain what to avoid using a negative command, put object pronouns in the appropriate position, and use the conditional for advice where it fits.',
            evidence: 'speaking',
          },
          {
            id: 'clarify-a-step',
            criterion:
              'Answer a follow-up about the procedure and rephrase a step so the listener can carry it out.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-b1-007',
        title: 'Informational reading and paraphrase',
        objective:
          'Understand a clear informational text on a familiar subject and convey its essential information.',
        vocabulary:
          'Everyday news, work/study information, interests, common collocations and word families.',
        grammar:
          'Relative que/donde/quien in familiar uses; pronoun reference; cause, contrast, and sequence markers.',
        prerequisiteIds: ['es-a2-008'],
        cefrAlignment:
          'B1 reading high-frequency everyday/job-related texts and mediating well-structured familiar information.',
        checklist: [
          {
            id: 'trace-main-and-supporting-points',
            criterion:
              'Identify the main points and supporting facts in a familiar informational text using cause, contrast, and sequence markers.',
          },
          {
            id: 'infer-meaning-and-reference',
            criterion:
              'Infer a familiar word or collocation using context or a word family. Resolve pronoun references and common relative clauses with que, donde, or quien.',
          },
          {
            id: 'paraphrase-the-essentials',
            criterion:
              "Relay the essential information in your own words and preserve the source's meaning and relationships.",
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-b1-009',
        title: 'Collaborative discussion and clarification',
        objective:
          'Help a group define a familiar task and maintain shared understanding during a spoken exchange.',
        vocabulary: 'Roles, priorities, proposals, reasons, clarification, agreement.',
        grammar:
          'Questions for elaboration; decir que + indicative in simple reporting; paraphrase and reference to earlier contributions.',
        prerequisiteIds: ['es-a2-010', 'es-b1-003'],
        cefrAlignment:
          'B1 mediation of concepts and communication through collaborative discussion, with visual support for complex information when needed.',
        checklist: [
          {
            id: 'invite-and-explore-a-proposal',
            criterion:
              'Invite someone to contribute, then ask them to explain how a proposal addresses a role or priority.',
            evidence: 'interaction',
          },
          {
            id: 'confirm-another-persons-view',
            criterion:
              'Restate an earlier contribution with clear attribution, using decir que + indicative where useful, and check that you understood it.',
            evidence: 'interaction',
          },
          {
            id: 'summarize-the-next-step',
            criterion:
              'Summarize what the group agreed to do next, including a role or priority where it matters.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-b1-010',
        title: 'Sustaining conversation through paraphrase',
        objective:
          'Maintain a familiar-topic exchange despite vocabulary gaps and recognize common usage differences.',
        vocabulary:
          'Everyday circumlocutions, interaction markers, context-relevant regional terms such as ordenador/computadora.',
        grammar:
          'Descriptive relative clauses; repair and reformulation patterns; consistent address forms.',
        teachingNotes: 'Text can check understanding of repair strategies only.',
        prerequisiteIds: ['es-a2-010', 'es-b1-007'],
        cefrAlignment:
          'B1 interaction maintenance, circumlocution, and confirmation of understanding.',
        checklist: [
          {
            id: 'work-around-a-missing-word',
            criterion:
              'Describe an unfamiliar word by its purpose or features using a relative clause, and ask for an explanation when needed.',
            evidence: 'interaction',
          },
          {
            id: 'recognize-regional-usage',
            criterion:
              'Work out the meaning of a familiar regional alternative from context, such as ordenador or computadora.',
          },
          {
            id: 'repair-and-close',
            criterion:
              'Rephrase a misunderstood message, check the repair worked, and close the exchange using a consistent form of address.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-b1-011',
        title: 'Main points and unprepared oral exchange',
        objective:
          'Follow clear standard speech on familiar matters and enter an unprepared conversation on those matters (**audio-dependent**).',
        vocabulary: 'Work, study, travel, interests, accessible current events.',
        grammar: 'Connected familiar tense patterns and explanatory clauses.',
        teachingNotes:
          'In text, identify main points and narrative relationships in transcripts only.',
        prerequisiteIds: ['es-a2-011', 'es-b1-001', 'es-b1-010'],
        cefrAlignment:
          'B1 oral reception, connected oral production, and unprepared familiar-topic interaction.',
        checklist: [
          {
            id: 'follow-a-clear-report',
            criterion:
              'Identify the main points of a clear report on work, study, travel, interests, or accessible current events and follow how the points relate.',
            evidence: 'listening',
          },
          {
            id: 'narrate-a-familiar-experience',
            criterion:
              'Narrate an experience on a familiar topic using connected tense patterns and a clause explaining what happened or why.',
            evidence: 'speaking',
          },
          {
            id: 'hold-an-unprepared-exchange',
            criterion:
              'Enter an unprepared discussion and respond to follow-up questions, taking brief planning pauses as needed.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-b1-012',
        title: 'Intelligible connected speech',
        objective:
          'Make connected speech generally intelligible through word stress, phrasing, and basic intonation (**audio-dependent**).',
        vocabulary:
          'Familiar phrases illustrating word boundaries, r/rr contrasts, and stressed/unstressed words.',
        grammar: 'Intonational groups; word and sentence stress; linking across word boundaries.',
        teachingNotes:
          'In text, recognize phrase boundaries and stress-related meaning contrasts only.',
        prerequisiteIds: ['es-a2-012'],
        cefrAlignment:
          'B1 phonological intelligibility with approximate word/utterance stress and intonation.',
        checklist: [
          {
            id: 'hear-boundaries-and-stress',
            criterion:
              'Identify intonational groups, stressed words, and an r/rr contrast in familiar connected speech.',
            evidence: 'listening',
          },
          {
            id: 'deliver-a-connected-account',
            criterion:
              'Give a short connected account with intelligible word and sentence stress, natural grouping, and linking across common word boundaries.',
            evidence: 'speaking',
          },
          {
            id: 'signal-meaning-with-intonation',
            criterion:
              'Use basic intonation to make a question, statement, or intended emphasis clear to a listener.',
            evidence: 'speaking',
          },
        ],
      },
    ],
  },
  {
    language: 'es',
    level: 'B2',
    lessons: [
      {
        id: 'es-b2-001',
        title: 'Sustained arguments and alternatives',
        objective:
          'Develop a clear argument on a general issue, weighing options and responding to a counterargument.',
        vocabulary:
          'Society, environment, education, technology, benefits, limitations, consequences.',
        grammar:
          'Causal, concessive, and consecutive clauses; aunque in factual/hypothetical contexts; contrast and conclusion markers.',
        prerequisiteIds: ['es-b1-003', 'es-b1-004'],
        cefrAlignment:
          'B2 explanation and sustained justification of viewpoints, including advantages and disadvantages.',
        checklist: [
          {
            id: 'develop-a-supported-claim',
            criterion:
              'Take a clear position on a general issue and support it with relevant detail and explicit cause-and-effect links.',
            evidence: 'speaking',
          },
          {
            id: 'compare-viable-alternatives',
            criterion:
              'Weigh the benefits, limitations, and consequences of alternatives. Use aunque with mood suited to a factual or hypothetical concession.',
            evidence: 'speaking',
          },
          {
            id: 'answer-an-objection',
            criterion:
              'Address a concrete counterargument and reach a justified conclusion with clear contrast and conclusion markers.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-b2-002',
        title: 'Hypotheses, regrets, and unreal outcomes',
        objective:
          'Explore hypothetical alternatives and explain how a past outcome could have differed.',
        vocabulary: 'Decisions, missed opportunities, causes, consequences, regret.',
        grammar:
          'Imperfect subjunctive with conditional simple; pluscuamperfecto subjunctive with conditional compuesto; si clauses; relevant -ra/-se alternatives.',
        prerequisiteIds: ['es-b1-001', 'es-b1-004', 'es-b1-005'],
        cefrAlignment:
          'B2 range for complex viewpoints and relatively high grammatical control; Spanish scope supported by Cervantes B2 course material.',
        checklist: [
          {
            id: 'distinguish-possible-from-hypothetical',
            criterion:
              'Explain how a realistic si clause differs from an unreal present or future condition with the imperfect subjunctive and simple conditional. Recognize common -ra and -se forms.',
          },
          {
            id: 'explore-a-past-alternative',
            criterion:
              'Explain how a missed opportunity or decision could have changed a past outcome using si + pluperfect subjunctive and the compound conditional.',
            evidence: 'speaking',
          },
          {
            id: 'express-regret-clearly',
            criterion:
              'State what actually happened, what you regret, and when the imagined condition and consequence would have occurred.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-b2-003',
        title: 'Certainty, evaluation, and reference',
        objective:
          'Make clear whether a claim is asserted, doubted, evaluated, or refers to something unidentified.',
        vocabulary: 'Evidence, probability, evaluation, requirements, known/unknown referents.',
        grammar:
          'Indicative/subjunctive in noun, relative, and concessive clauses; present perfect subjunctive; future/conditional for conjecture; future perfect for anticipated completion.',
        prerequisiteIds: ['es-b1-004', 'es-b1-005', 'es-b1-007'],
        cefrAlignment:
          'B2 clear viewpoints and sufficient grammatical range for complex sentence forms.',
        checklist: [
          {
            id: 'mark-certainty-and-evaluation',
            criterion:
              'Present a claim as supported, doubted, or evaluated using context-appropriate indicative or subjunctive, including the perfect subjunctive for a completed event where it fits.',
            evidence: 'speaking',
          },
          {
            id: 'describe-an-unidentified-referent',
            criterion:
              'Formulate a search or requirement for an unspecified person or item and explain the mood contrast with a known referent or a factual versus hypothetical concession.',
            evidence: 'speaking',
          },
          {
            id: 'conjecture-and-forecast-completion',
            criterion:
              'Distinguish conjecture about an uncertain situation from anticipated completion by a future point using future, conditional, and future-perfect forms in clear contexts.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-b2-004',
        title: 'Reporting statements and requests',
        objective:
          "Report another person's account, question, or request while preserving perspective and temporal relations.",
        vocabulary: 'Reporting verbs, announcements, interviews, instructions, explanations.',
        grammar:
          'Indirect statements/questions; reported requests with subjunctive; tense and deictic shifts; unchanged forms when context warrants them.',
        prerequisiteIds: ['es-b1-001', 'es-b1-009', 'es-b2-002'],
        cefrAlignment: 'B2 reliable transmission of detailed information and viewpoints.',
        checklist: [
          {
            id: 'attribute-statements-and-questions',
            criterion:
              'Report a statement and a direct question indirectly using appropriate reporting verbs and clear attribution.',
            evidence: 'speaking',
          },
          {
            id: 'report-a-request',
            criterion:
              'Relay an instruction or request with a reporting verb and the subjunctive, preserving who is expected to act.',
            evidence: 'speaking',
          },
          {
            id: 'preserve-perspective-and-timing',
            criterion:
              "Adjust person, time, place, and tense when the context requires it. Keep forms that still apply and report the source's position without implying agreement or adding details.",
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-b2-005',
        title: 'Detailed spoken explanations',
        objective:
          "Explain a process, trend, or issue in one's field of interest with clear organization and detail.",
        vocabulary: 'Field-relevant terminology, quantities, trends, methods, results.',
        grammar:
          'Passive with ser; passive/impersonal se; result states with estar; expanded noun phrases; relative clauses and reference chains.',
        prerequisiteIds: ['es-b1-006', 'es-b1-007'],
        cefrAlignment:
          "B2 detailed production and technical discussion within the learner's field.",
        checklist: [
          {
            id: 'structure-a-detailed-explanation',
            criterion:
              'Explain the stages of a process or a trend in a familiar field with relevant terminology, quantities, methods, or results.',
            evidence: 'speaking',
          },
          {
            id: 'distinguish-agent-process-and-result',
            criterion:
              'Use the passive with ser, passive or impersonal se, and result states with estar where they clarify who acted, what happened, or what resulted.',
            evidence: 'speaking',
          },
          {
            id: 'maintain-clear-reference',
            criterion:
              'Use expanded noun phrases and relative clauses to add useful detail, keeping references clear for a listener unfamiliar with part of the topic.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-b2-006',
        title: 'Stance and literary interpretation',
        objective:
          'Read articles, reports, and contemporary literary prose, distinguishing content from authorial viewpoint.',
        vocabulary:
          'Public issues, narrative description, evaluative language, common figurative expressions.',
        grammar:
          'Complex clause relationships; aspect in narration; reference, ellipsis, and discourse markers.',
        prerequisiteIds: ['es-b1-001', 'es-b1-007'],
        cefrAlignment:
          'B2 reading stance-bearing articles/reports and contemporary literary prose.',
        checklist: [
          {
            id: 'trace-a-written-argument',
            criterion:
              'Follow a line of reasoning in an article or report, resolving complex clause relationships, reference, ellipsis, and discourse markers.',
          },
          {
            id: 'identify-stance-with-evidence',
            criterion:
              "Distinguish factual content from an author's assessment and support your interpretation using evaluative or figurative wording from the passage.",
          },
          {
            id: 'interpret-narrative-motive',
            criterion:
              'Explain a plausible motive or event in contemporary prose using narrative aspect, description, and textual evidence. Mark where your interpretation is an inference.',
          },
        ],
      },
      {
        id: 'es-b2-008',
        title: 'Negotiation and disagreement',
        objective:
          'Participate actively in a multi-person spoken discussion, negotiating an outcome and handling misunderstanding.',
        vocabulary: 'Proposals, reservations, concessions, priorities, terms, compromise.',
        grammar:
          "Mitigation with conditional and subjunctive; concessive clauses; reference to others' contributions; reformulation markers.",
        prerequisiteIds: ['es-b1-009', 'es-b1-010', 'es-b2-001'],
        cefrAlignment: 'B2 active oral discussion and support for collaborative reasoning.',
        checklist: [
          {
            id: 'connect-and-qualify-a-response',
            criterion:
              'Refer accurately to an earlier contribution and justify a reservation with a concession and tactful conditional or subjunctive phrasing.',
            evidence: 'interaction',
          },
          {
            id: 'clarify-a-disputed-point',
            criterion:
              "Reformulate a disputed point, identify the source of disagreement, and confirm the parties' priorities or terms.",
            evidence: 'interaction',
          },
          {
            id: 'negotiate-an-outcome',
            criterion:
              'Compare feasible compromises in a multi-person exchange and check which terms participants can accept.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-b2-009',
        title: 'Detailed mediation of texts and ideas',
        objective:
          'Convey significant information and arguments from complex but well-structured material in a familiar field.',
        vocabulary:
          'Summarizing, comparison, evidence, points of agreement/disagreement, field-specific terms.',
        grammar: 'Reporting and reformulation; concessive/causal relations; cohesive reference.',
        prerequisiteIds: ['es-b2-004', 'es-b2-006'],
        cefrAlignment:
          "B2 mediation of detailed texts and development of others' ideas, with clarification available.",
        checklist: [
          {
            id: 'identify-claims-and-qualifications',
            criterion:
              'Identify the central claims of a complex but well-structured familiar text, along with key evidence, qualifications, and illustrative examples.',
          },
          {
            id: 'relay-the-argument',
            criterion:
              'Explain the argument to a new listener with accurate reporting, causal and concessive links, clear references, and relevant field terminology.',
            evidence: 'speaking',
          },
          {
            id: 'connect-contributions',
            criterion:
              "Connect two participants' ideas with accurate attribution, make the agreement or disagreement clear, and invite relevant elaboration.",
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-b2-010',
        title: 'Register and regional appropriateness',
        objective:
          'Adjust language to familiar social/professional contexts and interpret common regional or colloquial alternatives.',
        vocabulary: 'Common idioms, collocations, address conventions, workplace/social formulas.',
        grammar:
          'Contextual pronoun/address choices, including receptive voseo/vosotros where relevant; tense and pragmatic alternatives across varieties.',
        prerequisiteIds: ['es-b1-010'],
        cefrAlignment:
          'B2 linguistic range and appropriate participation in familiar social contexts.',
        checklist: [
          {
            id: 'adapt-a-request-to-audience',
            criterion:
              'Rephrase a request for a different social or professional relationship using suitable address, courtesy formulas, and register.',
            evidence: 'speaking',
          },
          {
            id: 'interpret-colloquial-effect',
            criterion:
              'Explain what a common idiom, collocation, or colloquial phrase conveys in context and how it may affect the listener.',
          },
          {
            id: 'recognize-regional-alternatives',
            criterion:
              'Interpret relevant voseo, vosotros, or regional uses of tense and politeness. Use context to distinguish a valid regional form from an error.',
          },
        ],
      },
      {
        id: 'es-b2-011',
        title: 'Extended oral argument and discussion',
        objective:
          'Follow extended speech on reasonably familiar topics and sustain an active oral discussion (**audio-dependent**).',
        vocabulary: 'News, public issues, interests, field-related explanations and argument.',
        grammar: 'Complex argument structure and varied cohesive devices.',
        teachingNotes: 'In text, identify viewpoints and lines of reasoning in transcripts only.',
        prerequisiteIds: ['es-b1-011', 'es-b2-001', 'es-b2-008'],
        cefrAlignment:
          'B2 extended oral comprehension and fluent, spontaneous interaction without undue strain.',
        checklist: [
          {
            id: 'follow-an-extended-argument',
            criterion:
              'Follow the main line of reasoning and identify major viewpoints in extended speech or standard-language media on a reasonably familiar topic.',
            evidence: 'listening',
          },
          {
            id: 'sustain-an-oral-discussion',
            criterion:
              "Defend a position with reasons, answer an objection, and respond to another speaker's point using cohesive transitions.",
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-b2-012',
        title: 'Prosody for clear emphasis',
        objective:
          'Use articulation, stress, and intonation to keep extended speech clear and highlight intended meaning (**audio-dependent**).',
        vocabulary: 'Phrases contrasting focus, questions, certainty, and polite requests.',
        grammar: 'Sentence focus, intonational grouping, rhythm, and common sound linking.',
        teachingNotes:
          'In text, recognize how alternative emphasis could change an interpretation only.',
        prerequisiteIds: ['es-b1-012'],
        cefrAlignment:
          'B2 phonological control with little or no effect of retained accent on intelligibility.',
        checklist: [
          {
            id: 'interpret-audible-emphasis',
            criterion:
              'Identify the information emphasized in spoken examples and distinguish how intonation can signal a question, certainty, or a polite request.',
            evidence: 'listening',
          },
          {
            id: 'deliver-clear-extended-speech',
            criterion:
              'Keep a sustained explanation intelligible through clear articulation, rhythmic grouping, and natural sound linking.',
            evidence: 'speaking',
          },
          {
            id: 'shift-focus-intentionally',
            criterion:
              'Vary sentence stress and intonation to highlight different information or change the intended force of a phrase.',
            evidence: 'speaking',
          },
        ],
      },
    ],
  },
  {
    language: 'es',
    level: 'C1',
    lessons: [
      {
        id: 'es-c1-001',
        title: 'Implicit meaning in demanding texts',
        objective:
          'Interpret long factual, literary, and specialized texts, recognizing implicit meaning and stylistic distinctions.',
        vocabulary: 'Abstract concepts, specialized terminology, connotation, metaphor, allusion.',
        grammar:
          'Dense noun phrases; embedded clauses; ellipsis; complex anaphoric reference and discourse organization.',
        prerequisiteIds: ['es-b2-006'],
        cefrAlignment:
          "C1 demanding reading, including specialized material outside one's field and distinctions of style.",
        checklist: [
          {
            id: 'infer-an-implicit-position',
            criterion:
              'Recover an implied position in a demanding factual text by tracing dense noun phrases, embedded clauses, ellipsis, and references across the argument.',
          },
          {
            id: 'explain-a-stylistic-contrast',
            criterion:
              'Explain how connotation, metaphor, or allusion changes a literary or factual reading using evidence from the text.',
          },
          {
            id: 'interpret-technical-instructions',
            criterion:
              'Work through unfamiliar technical instructions, using rereading or occasional reference checks to explain specialized terms and procedural relationships.',
          },
        ],
      },
      {
        id: 'es-c1-002',
        title: 'Nuanced stance and evidential distance',
        objective:
          'Express precise degrees of certainty, reservation, evaluation, and distance from a reported claim.',
        vocabulary:
          'Hedging, evidential language, reservations, competing interpretations, evaluative collocations.',
        grammar:
          'Context-sensitive mood choice; scope of negation; modal tense uses; conditional for attributed/unconfirmed claims; reporting-verb distinctions.',
        prerequisiteIds: ['es-b2-003', 'es-b2-004'],
        cefrAlignment: 'C1 precise formulation and flexible linguistic range for complex subjects.',
        checklist: [
          {
            id: 'calibrate-a-claims-certainty',
            criterion:
              'Distinguish assertion, inference, and attribution using precise reporting verbs, evidential wording, and modal tenses such as the conditional for an unconfirmed claim.',
            evidence: 'speaking',
          },
          {
            id: 'qualify-an-overgeneralization',
            criterion:
              'Limit a claim with suitable hedging, mood, evaluative wording, and scope of negation while keeping the main proposition clear.',
            evidence: 'speaking',
          },
          {
            id: 'adjust-commitment-in-reformulation',
            criterion:
              'Reformulate the same core claim to signal stronger or weaker commitment and explain the effect on a competing interpretation.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-c1-003',
        title: 'Information structure and fine grammatical control',
        objective:
          'Reorganize complex statements to control focus, agency, aspect, and reference without obscuring meaning.',
        vocabulary:
          'Abstract nominalizations, aspectual expressions, change-of-state verbs, verb–preposition combinations.',
        grammar:
          'Word order and dislocation; clitic reference and values of se; nominalization and non-finite clauses; nuanced ser/estar and aspectual periphrases.',
        prerequisiteIds: ['es-b2-005'],
        cefrAlignment: 'C1 flexibility, high grammatical accuracy, and controlled cohesion.',
        checklist: [
          {
            id: 'shift-focus-and-agency',
            criterion:
              'Reorganize a complex statement with word order, dislocation, nominalization, or a non-finite clause to change focus or clarify agency.',
            evidence: 'speaking',
          },
          {
            id: 'resolve-ambiguous-reference',
            criterion:
              'Identify an unclear antecedent or value of se and reformulate the statement with unambiguous clitic reference or an explicit referent.',
          },
          {
            id: 'distinguish-process-result-and-change',
            criterion:
              'Use nuanced ser/estar, change-of-state verbs, verb–preposition combinations, or aspectual periphrases to express the intended distinction. Self-correct a misleading formulation.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-c1-005',
        title: 'Diplomatic social and professional interaction',
        objective:
          'Handle a sensitive or complex spoken exchange using tactful, precise language adapted to the relationship.',
        vocabulary:
          'Reservations, objections, delicate requests, negotiated commitments, conciliatory language.',
        grammar:
          'Indirectness, mitigation, conditionals/subjunctive, modal periphrases, pragmatic discourse markers.',
        prerequisiteIds: ['es-b2-008', 'es-b2-010', 'es-c1-002'],
        cefrAlignment:
          'C1 flexible social/professional oral interaction and mediation of communication problems.',
        checklist: [
          {
            id: 'disagree-with-tact',
            criterion:
              'State a firm objection or reservation using indirectness, conditional or subjunctive phrasing, and discourse markers suited to the relationship.',
            evidence: 'interaction',
          },
          {
            id: 'clarify-a-commitment',
            criterion:
              'Test the meaning of an ambiguous commitment and negotiate a precise request, responsibility, or next step using appropriate modal language.',
            evidence: 'interaction',
          },
          {
            id: 'repair-a-sensitive-misunderstanding',
            criterion:
              "Adjust register and explain where interpretations diverged, drawing on what was expressed and acknowledging the other person's concerns.",
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-c1-006',
        title: 'Idioms, connotation, and cultural references',
        objective:
          'Interpret and use a broad range of idiomatic and colloquial language with sensitivity to context.',
        vocabulary:
          'Fixed expressions, figurative collocations, non-explicit humor, culturally situated references.',
        grammar: 'Pragmatic markers, expressive word order, ellipsis, contextual register shifts.',
        prerequisiteIds: ['es-b2-010', 'es-c1-001'],
        cefrAlignment:
          'C1 broad linguistic range, implicit meaning, and effective sociolinguistic adaptation.',
        checklist: [
          {
            id: 'interpret-idiom-and-connotation',
            criterion:
              'Paraphrase an unfamiliar idiom, figurative collocation, or implicit joke using context or reference support. Explain its connotations and the effect of a pragmatic marker, expressive word order, or ellipsis.',
          },
          {
            id: 'use-idiom-in-context',
            criterion:
              'Use a fitting idiomatic expression and adjust the surrounding language when the register or audience changes.',
            evidence: 'speaking',
          },
          {
            id: 'adapt-a-cultural-reference',
            criterion:
              'Explain or adapt a culturally situated reference for a different audience while preserving its effect and avoiding stereotypes.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-c1-007',
        title: 'Mediation of long complex material',
        objective:
          'Convey significant ideas from long complex material clearly, concisely, and accurately for a new audience.',
        vocabulary:
          'Abstract/specialized terms, definitions, paraphrase, source attribution, explanatory analogies.',
        grammar:
          'Reporting structures; nominal/verbal reformulation; cohesion across summaries and explanations.',
        prerequisiteIds: ['es-b2-009', 'es-c1-001'],
        cefrAlignment:
          "C1 text mediation beyond one's interests, with occasional checks of technical concepts.",
        checklist: [
          {
            id: 'reconstruct-a-difficult-argument',
            criterion:
              'Identify the reasoning and significant supporting ideas in long complex material, including source attribution and qualifications.',
          },
          {
            id: 'explain-a-technical-concept',
            criterion:
              'Define a technical term accurately, checking a reference as needed, and use a concise reformulation or analogy a non-specialist can follow.',
            evidence: 'speaking',
          },
          {
            id: 'deliver-an-accurate-summary',
            criterion:
              'Build a cohesive summary using reporting structures and nominal or verbal reformulation while preserving significant distinctions and qualifications.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-c1-008',
        title: 'Guiding collaborative reasoning',
        objective:
          'Guide a complex spoken discussion by connecting perspectives and helping participants reach a reasoned conclusion.',
        vocabulary: 'Assumptions, criteria, implications, shared ground, unresolved differences.',
        grammar:
          'Open questions; synthesis and concession markers; accurate attribution and cohesive reference.',
        prerequisiteIds: ['es-b2-008', 'es-b2-009', 'es-c1-005'],
        cefrAlignment:
          'C1 mediation of concepts and communication through perspective-sensitive collaborative reasoning.',
        checklist: [
          {
            id: 'build-on-prior-contributions',
            criterion:
              'Ask an open question that builds on accurately attributed contributions and probes an assumption, criterion, or implication.',
            evidence: 'interaction',
          },
          {
            id: 'weigh-competing-perspectives',
            criterion:
              'Connect competing proposals through synthesis and concession, and clarify the ambiguity influencing their evaluation.',
            evidence: 'interaction',
          },
          {
            id: 'guide-a-reasoned-conclusion',
            criterion:
              'Help the group reach a conclusion grounded in shared criteria while accurately retaining unresolved differences.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-c1-009',
        title: 'Implicit oral discourse and flexible delivery',
        objective:
          'Follow extended, loosely structured speech and communicate complex ideas fluently in social/professional exchanges (**audio-dependent**).',
        vocabulary:
          'Abstract issues, implicit attitudes, idiomatic language, professional discussion.',
        grammar:
          'Implicit discourse relationships, complex development, flexible turn-prefacing formulas.',
        teachingNotes:
          'In text, identify implicit relationships and attitudes in transcripts only.',
        prerequisiteIds: ['es-b2-011', 'es-c1-005'],
        cefrAlignment:
          'C1 extended oral comprehension, structured complex production, and fluent flexible interaction.',
        checklist: [
          {
            id: 'infer-unstated-links-and-attitudes',
            criterion:
              "Follow extended, loosely structured speech and demanding media, interpreting implicit relationships, idioms, and speakers' attitudes from context.",
            evidence: 'listening',
          },
          {
            id: 'develop-a-complex-presentation',
            criterion:
              'Integrate subthemes in a coherent presentation on an abstract issue and make relationships easy for listeners to follow.',
            evidence: 'speaking',
          },
          {
            id: 'respond-spontaneously',
            criterion:
              'Use flexible turn openings and respond fluently to an unexpected contribution or question in a social or professional exchange.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-c1-010',
        title: 'Prosody and pragmatic intent',
        objective:
          'Use a broad range of phonological features to convey pragmatic intent while remaining intelligible throughout (**audio-dependent**).',
        vocabulary: 'Phrases expressing reservation, reassurance, contrast, emphasis, and tact.',
        grammar:
          'Prosodic focus, intonational contours, rhythm, phrasing, and sound linking in connected speech.',
        teachingNotes: 'In text, explain possible prosodic intentions only.',
        prerequisiteIds: ['es-b2-012'],
        cefrAlignment:
          'C1 phonological control ensuring intelligibility despite possible retained accent features.',
        checklist: [
          {
            id: 'interpret-attitudes-from-prosody',
            criterion:
              'Explain how stress, intonation, rhythm, or phrasing conveys reservation, reassurance, contrast, or tact in heard examples.',
            evidence: 'listening',
          },
          {
            id: 'deliver-deliberate-pragmatic-focus',
            criterion:
              'Deliver a complex message with deliberate stress and intonational focus to convey an intended attitude, using clear articulation and linked phrasing.',
            evidence: 'speaking',
          },
        ],
      },
    ],
  },
  {
    language: 'es',
    level: 'C2',
    lessons: [
      {
        id: 'es-c2-001',
        title: 'Complex texts and interpretive nuance',
        objective:
          'Read virtually all types of complex Spanish text with ease, explaining subtle evaluative and stylistic effects.',
        vocabulary:
          'Abstract argument, literary imagery, specialized terms, allusion, irony, understatement.',
        grammar:
          'Marked syntax; layered reference; non-canonical ordering; context-bound ellipsis and rhetorical constructions.',
        prerequisiteIds: ['es-c1-001', 'es-c1-006'],
        cefrAlignment:
          'C2 reading abstract, structurally complex, specialized, and literary texts; precise interpretation of nuance.',
        checklist: [
          {
            id: 'reconstruct-a-layered-argument',
            criterion:
              'Reconstruct an argument in demanding specialized or abstract prose, resolving layered references, ellipsis, marked ordering, and rhetorical constructions.',
          },
          {
            id: 'weigh-literal-and-ironic-readings',
            criterion:
              'Distinguish literal meaning from irony or understatement where evidence supports it, and explain plausible alternative readings when the text is ambiguous.',
          },
          {
            id: 'explain-the-effect-of-form',
            criterion:
              'Show how syntax, imagery, allusion, or specialized wording shapes evaluation and interpretation in a complex text.',
          },
        ],
      },
      {
        id: 'es-c2-002',
        title: 'Synthesis across conflicting sources',
        objective:
          'Reconstruct and evaluate accounts from multiple written sources in a coherent synthesis preserving nuances and disagreement.',
        vocabulary:
          'Evidence, corroboration, contradiction, source limitations, evaluative and attributive language.',
        grammar:
          'Flexible reporting and qualification; source-reference chains; compression and expansion of complex clauses.',
        prerequisiteIds: ['es-c1-007', 'es-c2-001'],
        cefrAlignment:
          'C2 synthesis of sources and text mediation conveying evaluative aspects and most nuances precisely.',
        checklist: [
          {
            id: 'align-source-accounts-and-chronology',
            criterion:
              'Reconstruct the chronology across several written sources, distinguish corroboration from contradiction, and preserve uncertainty about disputed events.',
          },
          {
            id: 'evaluate-framing-and-source-limits',
            criterion:
              'Distinguish incompatible claims from differences in emphasis and explain how evaluative wording or sociocultural context shapes each account.',
          },
          {
            id: 'deliver-a-qualified-synthesis',
            criterion:
              'Present a coherent synthesis with traceable attribution and calibrated qualification, compressing or expanding complex details where useful and preserving substantive disagreements.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-c2-003',
        title: 'Precise reformulation and ambiguity control',
        objective:
          'Reformulate complex ideas to convey fine shades of meaning, eliminate unintended ambiguity, or create deliberate emphasis.',
        vocabulary:
          'Near-synonyms, idiomatic collocations, gradation, evaluative and aspectual distinctions.',
        grammar:
          'Flexible mood/tense selection, scope and focus, aspectual/modal alternatives, marked word order and reference control.',
        prerequisiteIds: ['es-c1-002', 'es-c1-003'],
        cefrAlignment:
          'C2 flexible reformulation, fine semantic distinctions, and consistent grammatical control.',
        checklist: [
          {
            id: 'compare-fine-distinctions',
            criterion:
              'Explain how near-synonyms, idiomatic collocations, and mood, tense, or aspect change evaluation, commitment, or implication in plausible formulations.',
          },
          {
            id: 'reshape-focus-deliberately',
            criterion:
              'Reformulate a complex idea using scope, modal choices, or marked word order to achieve a precise emphasis while keeping the relevant distinctions.',
            evidence: 'speaking',
          },
          {
            id: 'resolve-unintended-ambiguity',
            criterion:
              'Repair an ambiguous statement by adjusting reference or structure while retaining grammatical control and the intended meaning.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-c2-005',
        title: 'Sensitive interaction and unobtrusive repair',
        objective:
          "Handle complex spoken interaction with precise tone, anticipating misunderstanding and adjusting to others' reactions.",
        vocabulary:
          'Diplomatic distinctions, emotional nuance, idiomatic responses, sensitive qualifications.',
        grammar:
          "Flexible indirectness, mitigation, reference to others' wording, concise reformulation and discourse repair.",
        teachingNotes: 'Text can check recognition of repair strategies only.',
        prerequisiteIds: ['es-c1-005', 'es-c2-003'],
        cefrAlignment:
          'C2 flexible oral interaction, nuanced expression, and smooth communication repair.',
        checklist: [
          {
            id: 'anticipate-a-sensitive-implication',
            criterion:
              'Recognize where a phrase might create an unintended implication and recast it with precisely calibrated indirectness, mitigation, or qualification.',
            evidence: 'interaction',
          },
          {
            id: 'adapt-to-an-expressed-concern',
            criterion:
              "Respond to the emotional nuance of a stated concern, referring accurately to the other person's wording and adapting tone as reactions change.",
            evidence: 'interaction',
          },
          {
            id: 'repair-without-disrupting-the-exchange',
            criterion:
              'Backtrack and restructure a complex turn concisely while preserving the purpose and flow of the exchange.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-c2-006',
        title: 'Sociolinguistic nuance and rhetorical play',
        objective:
          'Interpret and deploy register, idiom, and non-explicit rhetorical play with fine sensitivity to audience and setting.',
        vocabulary:
          'Colloquialisms, wordplay, allusion, understatement, irony, context-specific formulas.',
        grammar:
          'Expressive syntax; pragmatic particles; register-dependent constructions; recognition of rare literary/administrative forms when encountered.',
        prerequisiteIds: ['es-c1-006', 'es-c2-001'],
        cefrAlignment:
          'C2 idiomatic range and sociolinguistic sensitivity, including subtle evaluative implications.',
        checklist: [
          {
            id: 'interpret-rhetorical-play',
            criterion:
              'Explain competing readings of wordplay, irony, or understatement and identify how expressive syntax, pragmatic particles, or shared knowledge produces the effect.',
          },
          {
            id: 'adapt-rhetoric-to-audience',
            criterion:
              'Adapt an allusion, idiom, or register-dependent formula for a new audience while keeping its intended rhetorical effect.',
            evidence: 'speaking',
          },
          {
            id: 'judge-marked-usage-in-context',
            criterion:
              'Explain why a rare literary, administrative, or colloquial form is effective or unsuitable for a particular setting.',
          },
        ],
      },
      {
        id: 'es-c2-007',
        title: 'Mediation across perspectives and communities',
        objective:
          'Mediate complex abstract disagreement while conveying fine distinctions and helping participants identify a way forward.',
        vocabulary:
          'Perspective, implicit assumptions, cultural framing, common ground, qualifications, competing priorities.',
        grammar:
          'Flexible attributed paraphrase, contrast, qualification, synthesis, and tactful questioning.',
        prerequisiteIds: ['es-c1-008', 'es-c2-002', 'es-c2-005'],
        cefrAlignment:
          'C2 mediation of concepts and communication across sociocultural/sociolinguistic differences.',
        checklist: [
          {
            id: 'explain-culturally-situated-implications',
            criterion:
              "Explain how context and implied assumptions shape a party's position, using attributed and qualified language that avoids generalizing to a community.",
            evidence: 'speaking',
          },
          {
            id: 'connect-and-test-competing-reasoning',
            criterion:
              'Compare underlying priorities and evaluate competing reasoning with tactful questions and precise contrast.',
            evidence: 'interaction',
          },
          {
            id: 'formulate-shared-ground',
            criterion:
              'Synthesize a possible way forward with clear attribution while preserving substantive disagreements and important qualifications.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-c2-008',
        title: 'Fast varied speech and oral-source synthesis',
        objective:
          'Understand virtually any oral discourse at fast natural speed after reasonable accent familiarization and synthesize oral/written sources (**audio-dependent**).',
        vocabulary: 'Broad abstract/specialized language, idioms, colloquialisms, evaluative cues.',
        grammar: 'Compressed and elliptical speech, implicit connections, reporting and synthesis.',
        teachingNotes:
          'In text, compare claims and source attribution across transcripts and reading material only.',
        prerequisiteIds: ['es-c1-009', 'es-c2-002'],
        cefrAlignment:
          'C2 oral reception with accent familiarization and synthesis across oral/written sources.',
        checklist: [
          {
            id: 'recover-arguments-at-natural-speed',
            criterion:
              'Follow fast, varied abstract or specialized speech after reasonable accent familiarization, resolving compressed wording, ellipsis, and implicit connections.',
            evidence: 'listening',
          },
          {
            id: 'distinguish-attitudes-across-sources',
            criterion:
              "Use evaluative cues, idioms, and colloquialisms to identify each speaker's attitude and distinguish stated positions from implications.",
            evidence: 'listening',
          },
          {
            id: 'synthesize-oral-and-written-sources',
            criterion:
              'Present an attributed synthesis combining spoken and written sources that preserves key differences of reasoning and tone.',
            evidence: 'speaking',
          },
        ],
      },
      {
        id: 'es-c2-009',
        title: 'Effortless oral interaction and effective presentation',
        objective:
          'Participate very fluently in complex oral exchanges and present a logically effective argument adapted to listeners (**audio-dependent**).',
        vocabulary:
          'Precise idiomatic language, fine qualifications, responsive turn-management expressions.',
        grammar:
          'Flexible rhetorical organization, reformulation, allusive reference, and grammatical control during spontaneous production.',
        teachingNotes: 'Text can check interpretation of contributions only.',
        prerequisiteIds: ['es-c1-009', 'es-c2-003', 'es-c2-005'],
        cefrAlignment:
          'C2 spontaneous oral fluency, skilled turn-taking, and effective oral production.',
        checklist: [
          {
            id: 'interweave-and-repair-spoken-turns',
            criterion:
              'Integrate multiple contributions using precise idiomatic wording and fine qualifications. Respond to intonational or available non-verbal cues and repair smoothly.',
            evidence: 'interaction',
          },
          {
            id: 'present-a-memorable-argument',
            criterion:
              'Organize a complex spoken argument for a specific audience and foreground memorable points with controlled emphasis and relevant references or allusions.',
            evidence: 'speaking',
          },
          {
            id: 'adapt-under-spontaneous-questioning',
            criterion:
              'Respond fluently to difficult questions, reformulating the argument when needed while retaining its nuance and grammatical control.',
            evidence: 'interaction',
          },
        ],
      },
      {
        id: 'es-c2-010',
        title: 'Prosody for fine shades of meaning',
        objective:
          'Control phonological and prosodic choices so finer intentions remain clear in complex speech (**audio-dependent**).',
        vocabulary:
          'Contextual phrases contrasting irony/sincerity, reassurance/reservation, and degrees of emphasis.',
        grammar: 'Interplay of intonation, stress, rhythm, pauses, and syntactic focus.',
        teachingNotes: 'In text, recognize possible effects of phrasing only.',
        prerequisiteIds: ['es-c1-010'],
        cefrAlignment:
          'C2 high phonological/prosodic control; retained accent features do not affect intelligibility.',
        checklist: [
          {
            id: 'distinguish-subtle-prosodic-effects',
            criterion:
              'Explain how intonation, stress, rhythm, pauses, and syntactic focus distinguish effects such as irony versus sincerity or reassurance versus reservation.',
            evidence: 'listening',
          },
          {
            id: 'vary-delivery-precisely',
            criterion:
              'Deliver the same complex message with contrasting fine intentions or degrees of emphasis. Adjust phrasing, rhythm, and focus while keeping the message intelligible.',
            evidence: 'speaking',
          },
        ],
      },
    ],
  },
]

export function getLessons(language: string, level: string): readonly Lesson[] {
  return (
    lessonCatalog.find((entry) => entry.language === language && entry.level === level)?.lessons ??
    []
  )
}

export function getLessonById(id: string): CatalogLesson | undefined {
  for (const { language, level, lessons } of lessonCatalog) {
    const lesson = lessons.find((entry) => entry.id === id)
    if (lesson) return { ...lesson, language, level }
  }
}

export const spanishTeachingGuidelines = `## Purpose and Scope

- A shared Spanish objective registry for A1–C2, using the corresponding files in \`guidelines/cefr/\` as the primary proficiency reference. This is a proposed instructional curriculum informed by accessible Instituto Cervantes material, with partial external verification; see Sources and Alignment Notes.
- Objectives define shared outcomes. Lessons can vary their examples, activities, and vocabulary within those outcomes. Vocabulary examples are illustrative; grammar lists identify useful resources rather than exhaustive requirements.
- Retain stable lesson and checklist IDs for equivalent revisions. Checklist criteria describe evidence for a lesson. Use the application's assessment rules to interpret that evidence.
- Levels build cumulatively. Higher objectives extend earlier capabilities through greater independence, complexity, precision, or sensitivity to audience. Prerequisite IDs name direct dependencies. The catalog determines the display order.
- Scope covers reading comprehension, vocabulary, grammar, listening, speaking, pronunciation, and oral interaction/mediation. Writing lessons, composition, orthography exercises, and written interaction practice are excluded; this registry does not represent full coverage of every CEFR skill. Gaps in numbering preserve existing IDs; removed IDs remain reserved.
- Spoken production, oral interaction, and oral mediation are in scope. Reading written sources remains in scope.
- Use a coherent, context-appropriate Spanish variety while developing receptive awareness of others. Include relevant distinctions such as tú/usted, ustedes/vosotros, and voseo without requiring production of every paradigm. Accept valid regional vocabulary, tense usage, and pronunciation; cultural conventions depend on community and situation. C2 does not require an accent indistinguishable from a first-language speaker or encyclopedic cultural knowledge.`

export const spanishCurriculumSources = `## Sources and Alignment Notes

- **Primary proficiency source:** The repository's [A1](guidelines/cefr/a1.ts), [A2](guidelines/cefr/a2.ts), [B1](guidelines/cefr/b1.ts), [B2](guidelines/cefr/b2.ts), [C1](guidelines/cefr/c1.ts), and [C2](guidelines/cefr/c2.ts) files. Alignment fields paraphrase their capability categories; they are not official descriptor numbers, quotations, or claims of exhaustive coverage. Reading and oral reception, oral production/interaction, mediation, and qualitative features inform the progression; writing descriptors are outside this application's curriculum scope.
- **Architectural context:** [Core](guidelines/tutor/core.ts), [Guided Learning](guidelines/tutor/guided.ts), and [Free Learning](guidelines/tutor/free.ts) were read for compatibility. Their teaching and progress rules remain separate from curriculum content.
- **PCIC framework, partially accessible via search-indexed official content:** [PCIC overview](https://cvc.cervantes.es/ensenanza/biblioteca_ELE/plan_curricular/default.htm), [index](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/indice.htm), and [general introduction](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/introduccion.htm). These support attention to communicative functions, language resources, discourse, and intercultural competence rather than a grammar-only course. The inventory headings do not verify every objective's exact level assignment.
- **Beginner/elementary scope cross-check:** Official [AVE Grama-Exprés contents](https://ave.cervantes.es/grama-expres/niveles-y-contenidos-de-los-cursos-grama-expres) and [Stockholm A2 course scope](https://estocolmo.cervantes.es/es/cursos_espanol/estudiantes_espanol/cursos_generales_espanol/generales_inicial_a2_espanol.htm), consulted through indexed content, support A2 past-tense narration, present-progressive forms, object pronouns, and common imperatives. These are examples of Cervantes instructional scope, not universal CEFR grammar requirements.
- **Intermediate scope cross-check:** The official [AVE B1 future-reference guidance](https://cvc.cervantes.es/ensenanza/actividades_ave/nivelII/ficha_46.htm), [Aveteca level index](https://cvc.cervantes.es/ensenanza/actividades_ave/aveteca.htm), and [Shanghai B2 course scope](https://shanghai.cervantes.es/es/cursos_espanol/nivel_B2.htm), consulted through indexed content, support B1 future-reference subjunctive and B2 imperfect/pluscuamperfecto subjunctive and conditional-compound work. No activities from these sources are reproduced here.
- **Advanced scope cross-check:** Indexed official [PCIC C1–C2 general objectives](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/01_objetivos_relacion_c1-c2.htm) and [C1–C2 grammar inventory](https://cvc.cervantes.es/ensenanza/biblioteca_Ele/plan_curricular/niveles/02_gramatica_inventario_c1-c2.htm) support attention to inference, register, modal nuance, and marked constructions. Paired-level search extracts do not always preserve column attribution; this registry's exact C1/C2 division is an instructional proposal checked primarily against the local descriptors.
- **Access limitation (2026-11-11):** Direct requests for the PCIC index and A1–A2/B1–B2 grammar inventories redirected to Cervantes maintenance; other requests failed. Official indexed extracts and course pages enabled partial cross-checking, not a complete inventory audit. This document is therefore a proposed, partially source-checked curriculum, not an officially verified or endorsed PCIC syllabus.
- **Interpretation and review:** CEFR describes capabilities rather than prescribing exact Spanish word/grammar lists. All IDs, groupings, prerequisites, examples, and exact instructional allocations here are application-specific proposals. Repeated grammar supports increasingly demanding communicative outcomes; first exposure is not equivalent to full control. Review exact PCIC column placements when access returns, particularly fine C1/C2 distinctions. Regional production priorities may be chosen per learner without changing shared communicative targets; no single regional variety is assumed.`
