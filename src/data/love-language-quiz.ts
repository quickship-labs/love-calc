export interface LoveLanguageQuestion {
  id: string;
  question: string;
  options: {
    id: string;
    text: string;
    scores: Record<string, number>;
  }[];
}

export interface LoveLanguageResult {
  id: string;
  title: string;
  emoji: string;
  description: string;
  traits: string[];
  tips: string[];
  famousExample: string;
}

export const loveLanguageResults: LoveLanguageResult[] = [
  {
    id: 'words-of-affirmation',
    title: 'Words of Affirmation',
    emoji: '\u{1F4AC}',
    description:
      'You feel most loved when your partner expresses their feelings through spoken or written words. Compliments, encouraging notes, and heartfelt "I love you" messages light up your world. You treasure verbal acknowledgment and thrive when your partner voices appreciation for who you are and what you do. A simple text saying "I believe in you" can turn your entire day around.',
    traits: [
      'Treasures handwritten love notes and thoughtful messages',
      'Feels deeply hurt by harsh words or criticism',
      'Remembers compliments for a long time',
      'Loves hearing specific reasons why they are appreciated',
      'Frequently expresses love and gratitude verbally',
    ],
    tips: [
      'Leave surprise notes in their bag, on the mirror, or in their lunch',
      'Be specific with your compliments rather than generic praise',
      'Send a midday text telling them something you admire about them',
      'Avoid sarcasm or dismissive language during disagreements',
    ],
    famousExample:
      'Elizabeth Barrett Browning, whose love sonnets to Robert Browning remain some of the most celebrated words of affirmation in literary history',
  },
  {
    id: 'acts-of-service',
    title: 'Acts of Service',
    emoji: '\u{1F6E0}\u{FE0F}',
    description:
      'Actions speak louder than words for you. When your partner goes out of their way to make your life easier, that is when you feel truly cherished. Whether it is handling a chore you dread or preparing a meal after a long day, these thoughtful gestures say "I love you" more powerfully than any words. You value effort and follow-through above all else.',
    traits: [
      'Notices and appreciates when someone helps without being asked',
      'Shows love by taking care of practical tasks for others',
      'Feels unloved when a partner is lazy or breaks commitments',
      'Values reliability and dependability in a relationship',
      'Often puts others needs before their own through helpful actions',
    ],
    tips: [
      'Pay attention to tasks they find stressful and handle them proactively',
      'Follow through on promises consistently to build trust',
      'Ask "How can I make your day easier?" and genuinely act on the answer',
      'Do not keep score of who did what; give freely',
    ],
    famousExample:
      'Mr. Rogers, who dedicated his life to serving others through everyday kindness and genuine helpfulness',
  },
  {
    id: 'receiving-gifts',
    title: 'Receiving Gifts',
    emoji: '\u{1F381}',
    description:
      'For you, a well-chosen gift is a symbol of love and thoughtfulness. It is not about the price tag but about the meaning behind it. You cherish when someone remembers a small detail you mentioned weeks ago and surprises you with something tied to that memory. A meaningful gift tells you that your partner truly sees and knows you.',
    traits: [
      'Keeps meaningful gifts and mementos for years',
      'Pays close attention to what others mention wanting',
      'Loves the excitement of both giving and receiving surprises',
      'Feels hurt when special occasions are forgotten or overlooked',
      'Values the thought and effort behind a gift more than its cost',
    ],
    tips: [
      'Keep a running list of things they casually mention wanting throughout the year',
      'Surprise them with small tokens that show you were thinking of them',
      'Put effort into meaningful wrapping and presentation',
      'Never forget birthdays, anniversaries, or other milestones that matter to them',
    ],
    famousExample:
      'The Magi from the biblical nativity story, whose carefully chosen gifts of gold, frankincense, and myrrh symbolized deep intentionality',
  },
  {
    id: 'quality-time',
    title: 'Quality Time',
    emoji: '\u{231B}',
    description:
      'Nothing says "I love you" like undivided attention. You feel most connected when your partner sets aside distractions and focuses entirely on being present with you. Shared experiences, deep conversations, and simply being together fill your emotional tank. A canceled plan or a partner glued to their phone can feel like a personal rejection.',
    traits: [
      'Values being fully present over multitasking during time together',
      'Feels deeply connected through shared experiences and adventures',
      'Gets hurt when a partner is distracted or cancels plans frequently',
      'Prefers meaningful one-on-one time over large group outings',
      'Cherishes rituals like weekly date nights or morning coffee together',
    ],
    tips: [
      'Put your phone away and maintain eye contact during conversations',
      'Schedule regular uninterrupted time together, even if it is just 20 minutes a day',
      'Plan experiences you can enjoy together rather than passively side by side',
      'Be mentally present, not just physically present, when spending time together',
    ],
    famousExample:
      'Barack and Michelle Obama, known for prioritizing regular date nights even during the busiest years in the White House',
  },
  {
    id: 'physical-touch',
    title: 'Physical Touch',
    emoji: '\u{1F917}',
    description:
      'Physical closeness is your emotional lifeline. A warm hug, a hand on your shoulder, or cuddling on the couch communicates love in a way that nothing else can. You feel most secure and connected through physical proximity and affectionate touch. Even small gestures like holding hands while walking can make you feel deeply bonded to your partner.',
    traits: [
      'Reaches out to hold hands, hug, or touch naturally and often',
      'Feels disconnected in a relationship that lacks physical affection',
      'Uses touch to comfort others during difficult moments',
      'Feels most relaxed and loved during close physical proximity',
      'Values greeting and parting rituals that involve physical closeness',
    ],
    tips: [
      'Incorporate casual touch throughout the day like a hand on the back or a quick hug',
      'Greet them and say goodbye with intentional physical affection',
      'Sit close together and maintain gentle contact during movies or meals',
      'Never withhold physical affection as punishment during disagreements',
    ],
    famousExample:
      'Princess Diana, whose willingness to embrace and physically comfort people broke royal protocol and conveyed deep compassion',
  },
];

export const loveLanguageQuestions: LoveLanguageQuestion[] = [
  {
    id: 'llq-1',
    question:
      'Your partner has had a rough day at work. What would make them feel most loved?',
    options: [
      {
        id: 'llq-1-a',
        text: 'Tell them how proud you are of how they handled it and that you believe in them',
        scores: {
          'words-of-affirmation': 3,
          'quality-time': 1,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-1-b',
        text: 'Take over the evening chores so they can relax without any responsibilities',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 3,
          'receiving-gifts': 1,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-1-c',
        text: 'Surprise them with their favorite treat or a small pick-me-up gift',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 3,
          'physical-touch': 1,
        },
      },
      {
        id: 'llq-1-d',
        text: 'Sit with them, put your phone away, and listen to everything they need to vent about',
        scores: {
          'words-of-affirmation': 1,
          'quality-time': 3,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-1-e',
        text: 'Give them a long, warm hug and gently rub their shoulders',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 3,
        },
      },
    ],
  },
  {
    id: 'llq-2',
    question:
      'It is your anniversary. Which gesture would mean the most to you?',
    options: [
      {
        id: 'llq-2-a',
        text: 'A heartfelt letter listing all the reasons your partner loves you',
        scores: {
          'words-of-affirmation': 3,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 1,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-2-b',
        text: 'Your partner plans the entire day so you do not have to worry about a single detail',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 1,
          'acts-of-service': 3,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-2-c',
        text: 'A thoughtful, personalized gift that shows they truly know you',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 3,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-2-d',
        text: 'A full day spent together doing your favorite activities, phones off',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 3,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 1,
        },
      },
      {
        id: 'llq-2-e',
        text: 'A slow dance in the living room ending in a long, intimate embrace',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 1,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 3,
        },
      },
    ],
  },
  {
    id: 'llq-3',
    question:
      'You are feeling insecure about the relationship. What would reassure you most?',
    options: [
      {
        id: 'llq-3-a',
        text: 'Hearing your partner say exactly why they chose you and what makes you special',
        scores: {
          'words-of-affirmation': 3,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 1,
        },
      },
      {
        id: 'llq-3-b',
        text: 'Seeing your partner rearrange their schedule to take something off your plate',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 3,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-3-c',
        text: 'Receiving a surprise that shows your partner was thinking about you',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 3,
          'physical-touch': 1,
        },
      },
      {
        id: 'llq-3-d',
        text: 'Your partner canceling other plans to spend the evening focused entirely on you',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 3,
          'acts-of-service': 1,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-3-e',
        text: 'Being held close and feeling their physical presence next to you',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 3,
        },
      },
    ],
  },
  {
    id: 'llq-4',
    question:
      'You accomplished something big at work. How would you most like your partner to celebrate with you?',
    options: [
      {
        id: 'llq-4-a',
        text: 'They brag about your achievement to friends and tell you how amazing you are',
        scores: {
          'words-of-affirmation': 3,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-4-b',
        text: 'They cook your favorite meal or handle all the evening responsibilities so you can savor the win',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 3,
          'receiving-gifts': 1,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-4-c',
        text: 'They surprise you with a meaningful gift to mark the milestone',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 3,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-4-d',
        text: 'They plan a special outing just for the two of you to celebrate together',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 3,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 1,
        },
      },
      {
        id: 'llq-4-e',
        text: 'They run up and give you the biggest hug and refuse to let go',
        scores: {
          'words-of-affirmation': 1,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 3,
        },
      },
    ],
  },
  {
    id: 'llq-5',
    question:
      'On a lazy Sunday morning, what feels like the most loving way to start the day?',
    options: [
      {
        id: 'llq-5-a',
        text: 'Waking up to a sweet good morning text or note on the pillow',
        scores: {
          'words-of-affirmation': 3,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 1,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-5-b',
        text: 'Your partner already made coffee and breakfast before you woke up',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 3,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-5-c',
        text: 'Finding a small surprise like flowers or your favorite pastry waiting for you',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 1,
          'receiving-gifts': 3,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-5-d',
        text: 'Lingering over coffee together, talking and laughing with nowhere to rush off to',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 3,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-5-e',
        text: 'Cuddling in bed for an extra hour, just enjoying being close',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 1,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 3,
        },
      },
    ],
  },
  {
    id: 'llq-6',
    question:
      'You are going through a difficult personal challenge. What kind of support means the most?',
    options: [
      {
        id: 'llq-6-a',
        text: 'Encouraging words reminding you of your strength and how much they believe in you',
        scores: {
          'words-of-affirmation': 3,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-6-b',
        text: 'Your partner quietly taking over your responsibilities so you can focus on healing',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 3,
          'receiving-gifts': 0,
          'physical-touch': 1,
        },
      },
      {
        id: 'llq-6-c',
        text: 'A care package with comfort items they picked out just for you',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 3,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-6-d',
        text: 'Your partner dropping everything to sit with you as long as you need',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 3,
          'acts-of-service': 1,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-6-e',
        text: 'A long embrace where you can just be held without needing to say anything',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 1,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 3,
        },
      },
    ],
  },
  {
    id: 'llq-7',
    question:
      'Which of these would make an ordinary weeknight feel special?',
    options: [
      {
        id: 'llq-7-a',
        text: 'A spontaneous voicemail or text telling you something they love about you',
        scores: {
          'words-of-affirmation': 3,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 1,
        },
      },
      {
        id: 'llq-7-b',
        text: 'Coming home to find the house cleaned and dinner already started',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 3,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-7-c',
        text: 'A small unexpected gift, like a book you mentioned wanting or your favorite snack',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 3,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-7-d',
        text: 'An unplanned evening walk together, just talking and connecting',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 3,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 1,
        },
      },
      {
        id: 'llq-7-e',
        text: 'Your partner pulling you close on the couch while watching a show together',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 1,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 3,
        },
      },
    ],
  },
  {
    id: 'llq-8',
    question:
      'You have been apart from your partner for a week. What reunion moment would mean the most?',
    options: [
      {
        id: 'llq-8-a',
        text: 'Hearing them say how much they missed you and how empty the days felt without you',
        scores: {
          'words-of-affirmation': 3,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-8-b',
        text: 'Finding out they handled all the errands and chores so your first day back is stress-free',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 3,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-8-c',
        text: 'They brought you back a souvenir or picked up something special to welcome you home',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 3,
          'physical-touch': 1,
        },
      },
      {
        id: 'llq-8-d',
        text: 'They cleared their entire schedule so you can spend the whole day together catching up',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 3,
          'acts-of-service': 1,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-8-e',
        text: 'Running into their arms for the biggest, longest hug imaginable',
        scores: {
          'words-of-affirmation': 1,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 3,
        },
      },
    ],
  },
  {
    id: 'llq-9',
    question:
      'What kind of social media post from your partner would make your heart skip a beat?',
    options: [
      {
        id: 'llq-9-a',
        text: 'A long, heartfelt caption about how grateful they are to have you in their life',
        scores: {
          'words-of-affirmation': 3,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-9-b',
        text: 'A behind-the-scenes photo showing something sweet they did for you',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 3,
          'receiving-gifts': 1,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-9-c',
        text: 'A photo of a surprise gift they are about to give you with a teaser caption',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 3,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-9-d',
        text: 'A candid photo from a special moment you shared together with a simple but sweet caption',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 3,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-9-e',
        text: 'A photo of the two of you embracing, showing how physically close and connected you are',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 3,
        },
      },
    ],
  },
  {
    id: 'llq-10',
    question:
      'Your partner forgot an important date. Which apology would be most meaningful?',
    options: [
      {
        id: 'llq-10-a',
        text: 'A sincere, detailed apology expressing exactly how much you mean to them',
        scores: {
          'words-of-affirmation': 3,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 1,
        },
      },
      {
        id: 'llq-10-b',
        text: 'They immediately make it up by handling things you have been stressed about',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 3,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-10-c',
        text: 'A make-up gift that shows they put real thought into what would delight you',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 3,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-10-d',
        text: 'Planning a special do-over day dedicated entirely to the two of you',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 3,
          'acts-of-service': 0,
          'receiving-gifts': 1,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-10-e',
        text: 'Holding you close while sincerely saying sorry, letting the physical closeness repair the hurt',
        scores: {
          'words-of-affirmation': 1,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 3,
        },
      },
    ],
  },
  {
    id: 'llq-11',
    question:
      'You are picking a partner for a long road trip. What quality matters most?',
    options: [
      {
        id: 'llq-11-a',
        text: 'Someone who keeps the conversation lively with genuine compliments and deep talks',
        scores: {
          'words-of-affirmation': 3,
          'quality-time': 1,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-11-b',
        text: 'Someone who handles all the driving, snacks, and navigation so you can relax',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 3,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-11-c',
        text: 'Someone who surprises you with a bag of your favorite road trip treats and a curated playlist',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 1,
          'receiving-gifts': 3,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-11-d',
        text: 'Someone who treasures the hours of uninterrupted togetherness the drive provides',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 3,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-11-e',
        text: 'Someone who holds your hand during the drive and is always within arm\'s reach',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 3,
        },
      },
    ],
  },
  {
    id: 'llq-12',
    question:
      'You are stressed about finances. How would your ideal partner respond?',
    options: [
      {
        id: 'llq-12-a',
        text: 'Reassuring you verbally that you are a team and that they admire how hard you work',
        scores: {
          'words-of-affirmation': 3,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-12-b',
        text: 'Sitting down and taking over the budget spreadsheet or finding ways to cut expenses',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 3,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-12-c',
        text: 'Planning an affordable but thoughtful surprise to lift your spirits',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 3,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-12-d',
        text: 'Setting aside an evening to talk through everything together without distractions',
        scores: {
          'words-of-affirmation': 1,
          'quality-time': 3,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-12-e',
        text: 'Wrapping their arms around you and letting you know everything will be okay through their warmth',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 3,
        },
      },
    ],
  },
  {
    id: 'llq-13',
    question:
      'What is the most romantic thing a partner could do during a vacation together?',
    options: [
      {
        id: 'llq-13-a',
        text: 'Write you a love letter and read it aloud at a scenic overlook',
        scores: {
          'words-of-affirmation': 3,
          'quality-time': 1,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-13-b',
        text: 'Research and plan the entire itinerary around your interests so you can just enjoy',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 3,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-13-c',
        text: 'Surprise you with a meaningful souvenir that captures a special moment from the trip',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 3,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-13-d',
        text: 'Spend an entire day exploring a new place together with no agenda, just the two of you',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 3,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-13-e',
        text: 'Walk along the beach hand in hand and share a slow dance under the stars',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 1,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 3,
        },
      },
    ],
  },
  {
    id: 'llq-14',
    question:
      'Which daily habit from a partner would make you feel most appreciated?',
    options: [
      {
        id: 'llq-14-a',
        text: 'Sending you an encouraging morning message or compliment every single day',
        scores: {
          'words-of-affirmation': 3,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-14-b',
        text: 'Making your morning coffee or packing your lunch without being asked',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 3,
          'receiving-gifts': 1,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-14-c',
        text: 'Randomly bringing home small tokens that reminded them of you throughout the day',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 3,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-14-d',
        text: 'Having an intentional 15 minutes every evening just to check in and connect',
        scores: {
          'words-of-affirmation': 1,
          'quality-time': 3,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-14-e',
        text: 'A goodnight kiss and a few minutes of closeness every night before sleep',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 3,
        },
      },
    ],
  },
  {
    id: 'llq-15',
    question:
      'If you could only keep one memory from your relationship, which would it be?',
    options: [
      {
        id: 'llq-15-a',
        text: 'The moment your partner said something so beautiful it made you cry happy tears',
        scores: {
          'words-of-affirmation': 3,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-15-b',
        text: 'The time they went far out of their way to help you when you needed it most',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 3,
          'receiving-gifts': 0,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-15-c',
        text: 'The perfectly chosen gift that showed they truly understand who you are',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 0,
          'acts-of-service': 0,
          'receiving-gifts': 3,
          'physical-touch': 0,
        },
      },
      {
        id: 'llq-15-d',
        text: 'A perfect day spent together where time seemed to stand still',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 3,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 1,
        },
      },
      {
        id: 'llq-15-e',
        text: 'The feeling of being wrapped in their arms knowing you are completely safe and loved',
        scores: {
          'words-of-affirmation': 0,
          'quality-time': 1,
          'acts-of-service': 0,
          'receiving-gifts': 0,
          'physical-touch': 3,
        },
      },
    ],
  },
];

export function getLoveLanguageById(
  id: string
): LoveLanguageResult | undefined {
  return loveLanguageResults.find((r) => r.id === id);
}

export function getAllLoveLanguageIds(): string[] {
  return loveLanguageResults.map((r) => r.id);
}
