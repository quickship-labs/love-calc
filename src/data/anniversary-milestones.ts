export interface AnniversaryMilestone {
  year: number;
  name: string;
  traditionalGift: string;
  modernGift: string;
  gemstone: string;
  flower: string;
  funFact: string;
}

export const anniversaryMilestones: AnniversaryMilestone[] = [
  {
    year: 1,
    name: 'Paper Anniversary',
    traditionalGift: 'Paper',
    modernGift: 'Clocks',
    gemstone: 'Gold Jewelry',
    flower: 'Carnation',
    funFact: 'Paper symbolizes the blank page of your new life together — a story just beginning to be written.',
  },
  {
    year: 2,
    name: 'Cotton Anniversary',
    traditionalGift: 'Cotton',
    modernGift: 'China',
    gemstone: 'Garnet',
    flower: 'Lily of the Valley',
    funFact: 'Cotton represents the flexibility and comfort you\'ve developed together — stronger when threads are woven.',
  },
  {
    year: 3,
    name: 'Leather Anniversary',
    traditionalGift: 'Leather',
    modernGift: 'Crystal or Glass',
    gemstone: 'Pearl',
    flower: 'Sunflower',
    funFact: 'Leather symbolizes protection and durability — your bond is becoming tougher and more resilient.',
  },
  {
    year: 4,
    name: 'Fruit & Flowers Anniversary',
    traditionalGift: 'Fruit & Flowers',
    modernGift: 'Appliances',
    gemstone: 'Blue Topaz',
    flower: 'Hydrangea',
    funFact: 'Fruits and flowers represent the blossoming of your relationship and the sweet rewards of nurturing love.',
  },
  {
    year: 5,
    name: 'Wood Anniversary',
    traditionalGift: 'Wood',
    modernGift: 'Silverware',
    gemstone: 'Sapphire',
    flower: 'Daisy',
    funFact: 'Wood represents the deep roots your relationship has grown — strong, natural, and built to weather any storm.',
  },
  {
    year: 6,
    name: 'Candy/Sugar Anniversary',
    traditionalGift: 'Candy or Sugar',
    modernGift: 'Wood Objects',
    gemstone: 'Amethyst',
    flower: 'Calla Lily',
    funFact: 'Sugar represents the sweetness that comes after years together — life with your partner just keeps getting sweeter.',
  },
  {
    year: 7,
    name: 'Wool Anniversary',
    traditionalGift: 'Wool or Copper',
    modernGift: 'Desk Sets',
    gemstone: 'Onyx',
    flower: 'Freesia',
    funFact: 'Seven years marks the traditional "itch" milestone — couples who make it past this are in it for the long haul.',
  },
  {
    year: 8,
    name: 'Bronze Anniversary',
    traditionalGift: 'Bronze or Pottery',
    modernGift: 'Linens & Lace',
    gemstone: 'Tourmaline',
    flower: 'Clematis',
    funFact: 'Bronze is an alloy — a beautiful mix of elements, just like your relationship combines two unique individuals.',
  },
  {
    year: 9,
    name: 'Pottery Anniversary',
    traditionalGift: 'Pottery or Willow',
    modernGift: 'Leather',
    gemstone: 'Lapis Lazuli',
    flower: 'Bird of Paradise',
    funFact: 'Pottery is shaped by hand and fired in a kiln — your love has been molded by experiences and strengthened by challenges.',
  },
  {
    year: 10,
    name: 'Tin/Aluminum Anniversary',
    traditionalGift: 'Tin or Aluminum',
    modernGift: 'Diamond Jewelry',
    gemstone: 'Diamond',
    flower: 'Daffodil',
    funFact: 'A decade together is a true milestone. Tin is flexible yet durable — just like your love that bends but never breaks.',
  },
  {
    year: 15,
    name: 'Crystal Anniversary',
    traditionalGift: 'Crystal',
    modernGift: 'Watches',
    gemstone: 'Ruby',
    flower: 'Rose',
    funFact: 'Crystal is clear and beautiful — after 15 years, you see each other with perfect clarity and love what you see.',
  },
  {
    year: 20,
    name: 'China Anniversary',
    traditionalGift: 'China',
    modernGift: 'Platinum',
    gemstone: 'Emerald',
    flower: 'Aster',
    funFact: 'Fine china is elegant and treasured — like the refined love that comes from two decades of partnership.',
  },
  {
    year: 25,
    name: 'Silver Anniversary',
    traditionalGift: 'Silver',
    modernGift: 'Sterling Silver',
    gemstone: 'Tsavorite',
    flower: 'Iris',
    funFact: 'Silver is precious and radiant — 25 years of love is one of life\'s greatest achievements.',
  },
  {
    year: 30,
    name: 'Pearl Anniversary',
    traditionalGift: 'Pearl',
    modernGift: 'Diamond',
    gemstone: 'Pearl',
    flower: 'Lily',
    funFact: 'Pearls are formed over many years from a single grain of sand — just as your love grew from a first meeting into something priceless.',
  },
  {
    year: 40,
    name: 'Ruby Anniversary',
    traditionalGift: 'Ruby',
    modernGift: 'Ruby',
    gemstone: 'Ruby',
    flower: 'Gladiolus',
    funFact: 'Rubies symbolize passion and devotion — after 40 years, the fire of your love still burns bright.',
  },
  {
    year: 50,
    name: 'Golden Anniversary',
    traditionalGift: 'Gold',
    modernGift: 'Gold',
    gemstone: 'Gold',
    flower: 'Yellow Rose',
    funFact: 'Half a century of love is truly golden. Only about 6% of married couples reach this incredible milestone.',
  },
  {
    year: 60,
    name: 'Diamond Anniversary',
    traditionalGift: 'Diamond',
    modernGift: 'Diamond',
    gemstone: 'Diamond',
    flower: 'White Rose',
    funFact: 'Diamonds are forever — and so is the love that lasts 60 years. This is the rarest and most celebrated anniversary.',
  },
];

export function getMilestoneByYear(year: number): AnniversaryMilestone | undefined {
  return anniversaryMilestones.find((m) => m.year === year);
}

export function getClosestMilestone(year: number): AnniversaryMilestone {
  let closest = anniversaryMilestones[0];
  let minDiff = Math.abs(year - closest.year);
  for (const m of anniversaryMilestones) {
    const diff = Math.abs(year - m.year);
    if (diff < minDiff) {
      minDiff = diff;
      closest = m;
    }
  }
  return closest;
}

export function getNextMilestone(year: number): AnniversaryMilestone | undefined {
  return anniversaryMilestones.find((m) => m.year > year);
}
