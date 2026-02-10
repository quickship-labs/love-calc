export interface DateIdea {
  title: string;
  description: string;
  budget: 'free' | 'low' | 'medium' | 'high';
  season: 'any' | 'spring' | 'summer' | 'fall' | 'winter';
}

export interface DateCategory {
  slug: string;
  title: string;
  emoji: string;
  description: string;
  ideas: DateIdea[];
}

export const dateCategories: DateCategory[] = [
  {
    slug: 'romantic',
    title: 'Romantic',
    emoji: '\u{1F339}',
    description:
      'Classic romance at its finest. These date ideas set the mood for connection, intimacy, and those butterflies-in-your-stomach moments that keep the spark alive.',
    ideas: [
      {
        title: 'Sunset Picnic',
        description:
          'Pack a blanket, a bottle of wine, and your favorite cheeses. Find a scenic spot and watch the sky turn golden together.',
        budget: 'low',
        season: 'any',
      },
      {
        title: 'Candlelit Dinner at Home',
        description:
          'Cook a new recipe together, set the table with candles and cloth napkins, and enjoy a restaurant-quality evening without leaving home.',
        budget: 'low',
        season: 'any',
      },
      {
        title: 'Stargazing Night',
        description:
          'Drive to a dark sky area, lay out blankets, and spend the evening identifying constellations and making wishes on shooting stars.',
        budget: 'free',
        season: 'summer',
      },
      {
        title: 'Couples Spa Evening',
        description:
          'Book a couples massage or create a DIY spa night at home with face masks, essential oils, and relaxing music.',
        budget: 'medium',
        season: 'any',
      },
      {
        title: 'Love Letter Exchange',
        description:
          'Each write a heartfelt letter to the other, then meet at a cozy cafe to read them aloud over coffee or cocktails.',
        budget: 'low',
        season: 'any',
      },
      {
        title: 'Rooftop or Skyline Dinner',
        description:
          'Find a restaurant with a stunning view and splurge on a multi-course meal while overlooking the city lights.',
        budget: 'high',
        season: 'summer',
      },
      {
        title: 'Sunrise Hike',
        description:
          'Wake up before dawn and hike to a scenic viewpoint to watch the sunrise together with hot coffee in a thermos.',
        budget: 'free',
        season: 'spring',
      },
      {
        title: 'Horse-Drawn Carriage Ride',
        description:
          'Find a local carriage service and take a leisurely ride through a park or historic district, snuggled up under a blanket.',
        budget: 'high',
        season: 'winter',
      },
      {
        title: 'Botanical Garden Stroll',
        description:
          'Wander through beautiful gardens hand in hand, stopping to smell the flowers and snap photos of your favorite blooms.',
        budget: 'low',
        season: 'spring',
      },
      {
        title: 'Private Movie Screening',
        description:
          'Rent a projector or use a big screen to create a private outdoor movie night with your favorite romantic film, popcorn, and cozy blankets.',
        budget: 'low',
        season: 'summer',
      },
    ],
  },
  {
    slug: 'adventure',
    title: 'Adventure',
    emoji: '\u{1F3D4}\u{FE0F}',
    description:
      'Get your adrenaline pumping together. These adventurous dates create unforgettable shared memories and bring out a playful, daring side of your relationship.',
    ideas: [
      {
        title: 'Rock Climbing',
        description:
          'Hit an indoor climbing gym or tackle an outdoor route. Belaying each other builds trust and teamwork like nothing else.',
        budget: 'medium',
        season: 'any',
      },
      {
        title: 'Kayaking or Canoeing',
        description:
          'Rent a two-person kayak and paddle through calm waters, exploring hidden coves and enjoying nature from the water.',
        budget: 'medium',
        season: 'summer',
      },
      {
        title: 'Zip Lining',
        description:
          'Soar through the treetops together on a zip line course. The shared thrill creates an instant bonding experience.',
        budget: 'medium',
        season: 'any',
      },
      {
        title: 'Escape Room Challenge',
        description:
          'Test your teamwork and problem-solving skills in a themed escape room. Competing against the clock brings out your collaborative best.',
        budget: 'medium',
        season: 'any',
      },
      {
        title: 'Camping Under the Stars',
        description:
          'Pack the tent and head to a campground. Roast marshmallows, tell stories by the fire, and fall asleep to the sounds of nature.',
        budget: 'low',
        season: 'summer',
      },
      {
        title: 'Hot Air Balloon Ride',
        description:
          'Drift above the landscape in a hot air balloon for a truly magical and once-in-a-lifetime experience together.',
        budget: 'high',
        season: 'fall',
      },
      {
        title: 'Snorkeling or Scuba Diving',
        description:
          'Explore an underwater world together. Even beginners can enjoy a guided snorkeling tour at a local reef or lake.',
        budget: 'medium',
        season: 'summer',
      },
      {
        title: 'Mountain Biking',
        description:
          'Rent mountain bikes and tackle a scenic trail together. Stop along the way for water breaks and photo opportunities.',
        budget: 'medium',
        season: 'fall',
      },
      {
        title: 'Spontaneous Road Trip',
        description:
          'Pick a direction, set a time limit, and just drive. Stop at whatever catches your eye along the way for a truly unscripted adventure.',
        budget: 'medium',
        season: 'any',
      },
      {
        title: 'Ice Skating',
        description:
          'Lace up and hit the rink together. Holding hands to keep each other balanced is half the fun.',
        budget: 'low',
        season: 'winter',
      },
    ],
  },
  {
    slug: 'budget-friendly',
    title: 'Budget-Friendly',
    emoji: '\u{1F4B0}',
    description:
      'Love does not require a big budget. These creative and meaningful dates prove that the best moments together cost little to nothing but create priceless memories.',
    ideas: [
      {
        title: 'Farmers Market Morning',
        description:
          'Stroll through a local farmers market, sample free tastings, and pick up fresh ingredients to cook a meal together.',
        budget: 'low',
        season: 'any',
      },
      {
        title: 'Library Date',
        description:
          'Spend a quiet afternoon browsing a beautiful library. Pick books for each other and read in a cozy corner together.',
        budget: 'free',
        season: 'any',
      },
      {
        title: 'Free Museum Day',
        description:
          'Many museums offer free admission days. Explore art, history, or science exhibits together and share your favorite finds.',
        budget: 'free',
        season: 'any',
      },
      {
        title: 'Volunteer Together',
        description:
          'Sign up to volunteer at a local shelter, food bank, or community garden. Doing good together strengthens your bond.',
        budget: 'free',
        season: 'any',
      },
      {
        title: 'Photo Walk',
        description:
          'Explore your neighborhood with your phone cameras and challenge each other to capture creative photos of everyday scenes.',
        budget: 'free',
        season: 'any',
      },
      {
        title: 'Beach or Lake Day',
        description:
          'Pack sandwiches and towels for a relaxing day by the water. Swim, build sandcastles, and enjoy the sun without spending a dime.',
        budget: 'free',
        season: 'summer',
      },
      {
        title: 'Thrift Store Challenge',
        description:
          'Give each other a small budget and race to find the most creative or hilarious outfit for the other person to wear.',
        budget: 'low',
        season: 'any',
      },
      {
        title: 'Park Picnic and People Watching',
        description:
          'Bring homemade snacks to a busy park and spend the afternoon making up funny backstories for the people you see.',
        budget: 'free',
        season: 'spring',
      },
      {
        title: 'Free Outdoor Concert or Festival',
        description:
          'Check local event listings for free concerts in the park, street festivals, or community events happening near you.',
        budget: 'free',
        season: 'summer',
      },
      {
        title: 'Geocaching Adventure',
        description:
          'Download a geocaching app and go on a treasure hunt together. It turns any walk into an exciting exploration.',
        budget: 'free',
        season: 'any',
      },
    ],
  },
  {
    slug: 'at-home',
    title: 'At Home',
    emoji: '\u{1F3E0}',
    description:
      'The best dates do not always require leaving the house. These cozy at-home ideas turn your living space into the perfect setting for connection and fun.',
    ideas: [
      {
        title: 'Build a Blanket Fort',
        description:
          'Construct an epic blanket fort in the living room, crawl inside with snacks and fairy lights, and watch your favorite show.',
        budget: 'free',
        season: 'any',
      },
      {
        title: 'International Cooking Night',
        description:
          'Pick a country you have never visited, research a traditional recipe together, and create an authentic meal from scratch.',
        budget: 'low',
        season: 'any',
      },
      {
        title: 'Game Night Tournament',
        description:
          'Set up a bracket of board games, card games, and video games. Keep score throughout the night and crown an ultimate champion.',
        budget: 'free',
        season: 'any',
      },
      {
        title: 'Wine or Cocktail Tasting',
        description:
          'Buy a few different wines or cocktail ingredients and do a blind tasting at home. Rate and discuss each one together.',
        budget: 'medium',
        season: 'any',
      },
      {
        title: 'Couple\'s Book Club',
        description:
          'Choose a book to read together, set a deadline, and then have an in-depth discussion over dinner about your thoughts.',
        budget: 'free',
        season: 'any',
      },
      {
        title: 'Indoor Camping',
        description:
          'Set up a tent in the living room, make indoor s\'mores, and tell stories as if you were deep in the wilderness.',
        budget: 'free',
        season: 'winter',
      },
      {
        title: 'Baking Competition',
        description:
          'Each pick a dessert recipe, bake simultaneously, and then judge each other\'s creations on taste, presentation, and creativity.',
        budget: 'low',
        season: 'any',
      },
      {
        title: 'Puzzle Night',
        description:
          'Tackle a challenging jigsaw puzzle together while listening to music or a podcast. The teamwork is surprisingly satisfying.',
        budget: 'low',
        season: 'any',
      },
      {
        title: 'Create a Time Capsule',
        description:
          'Fill a box with photos, notes to your future selves, and small mementos from your relationship. Set a date to open it years from now.',
        budget: 'free',
        season: 'any',
      },
      {
        title: 'DIY Movie Marathon',
        description:
          'Pick a movie series or theme, make themed snacks for each film, and settle in for a full day of cinematic adventure together.',
        budget: 'low',
        season: 'any',
      },
    ],
  },
  {
    slug: 'foodie',
    title: 'Foodie',
    emoji: '\u{1F37D}\u{FE0F}',
    description:
      'The way to the heart is through the stomach. These food-focused dates let you explore new flavors, learn new skills, and share delicious experiences together.',
    ideas: [
      {
        title: 'Food Truck Crawl',
        description:
          'Map out a route of local food trucks and share a small dish from each one. Rate your favorites and discover hidden gems.',
        budget: 'medium',
        season: 'any',
      },
      {
        title: 'Cooking Class',
        description:
          'Sign up for a couples cooking class to learn a new cuisine together. The kitchen teamwork and tasting are equally fun.',
        budget: 'medium',
        season: 'any',
      },
      {
        title: 'Progressive Dinner',
        description:
          'Visit three different restaurants in one evening: appetizers at the first, entrees at the second, and dessert at the third.',
        budget: 'high',
        season: 'any',
      },
      {
        title: 'Farmers Market to Table',
        description:
          'Shop at a farmers market together, then come home and create a meal using only what you bought. No recipe, just creativity.',
        budget: 'low',
        season: 'spring',
      },
      {
        title: 'Chocolate or Cheese Tasting',
        description:
          'Visit a specialty shop or order a tasting kit. Sample different varieties and learn to identify flavors and origins together.',
        budget: 'medium',
        season: 'any',
      },
      {
        title: 'Breakfast for Dinner',
        description:
          'Make an elaborate brunch spread for dinner: pancakes, eggs, waffles, fresh fruit, and mimosas. Everything tastes better at the wrong time.',
        budget: 'low',
        season: 'any',
      },
      {
        title: 'Secret Restaurant Discovery',
        description:
          'Each person secretly picks a restaurant the other has never been to. Take turns surprising each other on alternating weeks.',
        budget: 'medium',
        season: 'any',
      },
      {
        title: 'Homemade Pasta Night',
        description:
          'Buy a bag of flour and some eggs and learn to make pasta from scratch together. The messy process is half the fun.',
        budget: 'low',
        season: 'any',
      },
      {
        title: 'Dessert Bar Hop',
        description:
          'Skip dinner entirely and visit multiple bakeries, ice cream shops, and dessert bars for a sweet-filled evening out.',
        budget: 'medium',
        season: 'any',
      },
      {
        title: 'Backyard BBQ for Two',
        description:
          'Fire up the grill for an intimate outdoor barbecue. Experiment with marinades, sides, and grilled desserts like peaches with ice cream.',
        budget: 'medium',
        season: 'summer',
      },
    ],
  },
  {
    slug: 'creative',
    title: 'Creative',
    emoji: '\u{1F3A8}',
    description:
      'Unleash your artistic sides together. These creative dates encourage self-expression, laughter, and discovering talents you never knew you had.',
    ideas: [
      {
        title: 'Paint and Sip Night',
        description:
          'Set up canvases and paints at home with a glass of wine each. Follow a tutorial or freestyle and compare your masterpieces at the end.',
        budget: 'low',
        season: 'any',
      },
      {
        title: 'Pottery or Ceramics Class',
        description:
          'Take a pottery wheel class together and try your hand at sculpting bowls, mugs, or vases. The hands-on messiness is deeply fun.',
        budget: 'medium',
        season: 'any',
      },
      {
        title: 'Write a Song Together',
        description:
          'Even if neither of you is musical, try writing lyrics and a simple melody together. The result will be hilariously memorable.',
        budget: 'free',
        season: 'any',
      },
      {
        title: 'Photography Challenge',
        description:
          'Pick a theme like "joy" or "contrast" and spend an afternoon photographing your interpretations. Share and discuss your favorites over dinner.',
        budget: 'free',
        season: 'any',
      },
      {
        title: 'DIY Craft Project',
        description:
          'Pick a project from Pinterest like custom candles, tie-dye shirts, or macrame wall hangings, and make them together.',
        budget: 'low',
        season: 'any',
      },
      {
        title: 'Improv Comedy Workshop',
        description:
          'Take a beginner improv class together. Learning to think on your feet and make each other laugh is an incredible bonding experience.',
        budget: 'medium',
        season: 'any',
      },
      {
        title: 'Collaborative Mural',
        description:
          'Get a large canvas or roll of paper and create a mural together. Take turns adding elements until you have a shared work of art.',
        budget: 'low',
        season: 'any',
      },
      {
        title: 'Short Film Night',
        description:
          'Write a short script, assign roles, and film a mini movie with your phone. Editing it together afterward is half the fun.',
        budget: 'free',
        season: 'any',
      },
      {
        title: 'Dance Lesson',
        description:
          'Learn a new dance style together, whether it is salsa, swing, or ballroom. Many studios offer beginner drop-in classes for couples.',
        budget: 'medium',
        season: 'any',
      },
      {
        title: 'Vision Board Workshop',
        description:
          'Gather magazines, scissors, and glue. Create individual or shared vision boards for your dreams and goals, then present them to each other.',
        budget: 'low',
        season: 'winter',
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): DateCategory | undefined {
  return dateCategories.find((c) => c.slug === slug);
}

export function getAllCategorySlugs(): string[] {
  return dateCategories.map((c) => c.slug);
}
