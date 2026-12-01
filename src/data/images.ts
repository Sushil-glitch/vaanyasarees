/**
 * Every photograph used by the seed data, in one place.
 * Replace these with your own product photography before launch.
 * `alt` is the source library's description of the photo.
 */
export interface Photo { src: string; alt: string; page: string }

const px = (id: number, alt: string): Photo => ({
  src: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`,
  alt,
  page: `https://www.pexels.com/photo/${id}/`,
});
const un = (path: string, alt: string): Photo => ({
  src: `https://images.unsplash.com/${path}`,
  alt,
  page: `https://images.unsplash.com/${path}`,
});

export const photos = {
  // Bridal and red
  brideRed: px(35820445, "Bride in a red saree with gold jewellery at a traditional wedding"),
  redOutdoor: px(28943543, "Woman in a red saree with gold jewellery outdoors"),
  redCloseUp: px(28943531, "Close-up of a red saree with traditional jewellery"),
  redRustic: px(28943544, "Portrait of a woman in a red saree in a rustic setting"),
  redIndoor: px(28943676, "Woman in a red saree with jewellery"),
  bridalRedGold: un("photo-1654764746225-e63f5e90facd", "Woman in a red and gold bridal outfit"),
  bridalRedGoldTwo: un("photo-1654764746590-841871176bc0", "Red and gold bridal ensemble"),
  bridalLookingDown: un("photo-1570212773364-e30cd076539e", "Woman wearing a wedding saree, looking downwards"),
  redBrown: un("photo-1610030469983-98e550d6193c", "Woman in a red and brown saree"),

  // Pink, pastel and lavender
  pinkSilk: px(35108820, "Woman in a pink silk saree with jewellery"),
  pinkSilkIndoor: px(35108811, "Pink silk saree with gold jewellery, indoors"),
  pinkSilkDetail: px(35108809, "Intricately woven pink silk saree"),
  pinkBlue: px(35108855, "Woman in a pink and blue saree"),
  lavender: px(35108864, "Lavender silk saree against a textured wall"),
  pinkOrange: un("photo-1617627143750-d86bc21e42bb", "Pink and orange saree with gold jewellery"),
  pinkPorch: un("photo-1732709470611-670308da8c5e", "Woman in a pink saree on a porch"),

  // Blue, teal, purple
  blueBanarasi: px(38890438, "Blue Banarasi silk saree displayed with flowers and brass"),
  bluePortrait: px(28517481, "Portrait of a woman in a blue saree"),
  tealPurple: px(35108863, "Woman in a teal and purple saree"),
  purpleGold: un("photo-1641699862936-be9f49b1c38d", "Woman in a purple and gold saree"),
  blueYellow: un("photo-1610189012906-4c0aa9b9781e", "Woman in a blue and yellow saree"),
  blueYellowTwo: un("photo-1610189013429-a703f4b245cf", "Blue and yellow saree"),
  tealFabric: un("photo-1676696706907-0e04665b80bd", "Close view of teal fabric"),

  // Yellow, orange, green
  yellowGold: px(6593898, "Woman in a yellow and gold saree against a textured backdrop"),
  yellowGarden: px(33368821, "Woman in a yellow saree seated in a garden"),
  yellowForest: px(33368823, "Woman in a yellow saree in a wooded area"),
  yellowPink: px(9419023, "South Indian saree in yellow and pink with jewellery"),
  orangeSeated: px(28943474, "Woman seated indoors in a traditional orange saree"),
  orangePortrait: px(28943495, "Portrait in an orange saree with jewellery"),
  orangeMarket: px(28943465, "Woman in orange, seated in a market setting"),
  greenSilver: px(28054616, "South Indian saree in green and silver with jewellery"),
  greenJewels: un("photo-1679006831648-7c9ea12e5807", "Woman wearing a green saree and jewellery"),
  greenGoldRed: un("flagged/photo-1551854716-8b811be39e7e", "Green, gold and red saree"),
  whiteRed: un("photo-1678705730064-a7ecbab4b3fb", "Woman in a white and red saree"),

  // Textiles, details and craft
  kanchiStack: px(10317106, "Stack of Kanchipuram silk sarees"),
  kanchiCloseUp: px(10317113, "Close-up of Kanchipuram silk with woven patterns"),
  kanchiColours: px(10317127, "Colourful silks from Kanchipuram"),
  paisleyZari: px(6167463, "Saree with golden paisley patterns and flowers"),
  banglesSaree: px(5447529, "Saree displayed with golden bangles"),
  loomSilk: px(14695808, "Artisan weaving silk threads on a traditional loom"),
  loomHands: px(28382914, "Artisan weaving on a handloom"),
  loomColour: px(24738158, "Handloom weaving a colourful textile"),

  // Lifestyle
  heroSaree: px(20762224, "Woman in a red and gold traditional saree against a dark studio background"),
  heroTree: px(37054318, "Woman in a traditional saree beside a large tree"),
  mirror: px(28943617, "Woman in a saree before a mirror in a rustic room"),
  rustic: px(28943520, "Saree portrait with a rustic backdrop"),
  bengaluru: px(27575104, "Luxurious silk saree with traditional jewellery"),
  indoorElegant: px(35108770, "Woman in a saree with jewellery indoors"),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export const altFor = (src: string, fallback: string) =>
  Object.values(photos).find((p) => p.src === src)?.alt ?? fallback;
