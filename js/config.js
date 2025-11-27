let player = undefined;
let page = 1;
let step = 1;
let okeyPressed = false;
let chatBoxOn = true;
let randomN = true;
let Andriod = false;
let putOn = false;

let delayChat = 100;
let health = 100;
let score = 0;
let bonus = 100;
let totalTime = 180;
let seconds = totalTime;

let fruitImg;
let playerImg;
let backgroundImg;
let foodlessBg;
let burgerImg;
let keysImg;
let man1Img;
let man2Img;
let man3Img;
let man4Img;
let man5Img;
let arrowImg;
let spaceImg;
let shadow = "rgba(200,200,100,.4)";
let shadow2 = "rgba(255,200,100,.8)";

let width = 900;
let height = 700;

let foods = [];
let fruits = [];
let drops = [];
let mans = [];
let manImages = [];
let wasteFoods = [];
let manMessage = "Have you ever been on a rollercoaster?";
// Areas
let manPositions = [
  {
    x: 157.5479742306382,
    y: 241.42808182598793,
  },
  {
    x: 219.91471197051027,
    y: 294.16780785338517,
  },
  {
    x: 297.6332620771201,
    y: 263.4828763465359,
  },
  {
    x: 361.91897636283437,
    y: 298.96232840133035,
  },
  {
    x: 433.88059683191756,
    y: 230.88013662050847,
  },
  {
    x: 531.7484006698706,
    y: 230.88013662050847,
  },
  {
    x: 591.2366735909794,
    y: 289.37328730544,
  },
  {
    x: 660.3198292412992,
    y: 238.5513694972208,
  },
  {
    x: 762.9850744438578,
    y: 278.8253420999605,
  },
  {
    x: 771.7697226314912,
    y: 502.2499996342071,
  },
  {
    x: 646.8869934204037,
    y: 502.2499996342071,
  },
  {
    x: 590.2771853180583,
    y: 615.400684565714,
  },
  {
    x: 509.6801703926851,
    y: 509.9212325109194,
  },
  {
    x: 414.69083137349537,
    y: 597.1815064835222,
  },
  {
    x: 330.25586335643777,
    y: 500.332191415029,
  },
  {
    x: 236.22601261016914,
    y: 596.2226023739331,
  },
  {
    x: 197.84648169332476,
    y: 502.2499996342071,
  },
];
let burgerArea = [
  {
    x: 84.5,
    y: 266.5,
  },
  {
    x: 84.5,
    y: 373.5,
  },

  {
    x: 226.5,
    y: 665.5,
  },
  {
    x: 310.5,
    y: 666.5,
  },
  {
    x: 378.5,
    y: 669.5,
  },
  {
    x: 449.5,
    y: 670.5,
  },
  {
    x: 518.5,
    y: 667.5,
  },
  {
    x: 837.5,
    y: 610.5,
  },
  {
    x: 836.5,
    y: 493.5,
  },
  {
    x: 842.5,
    y: 143.5,
  },
  {
    x: 499.5,
    y: 137.5,
  },
];
let fruitArea = [
  {
    x: 210.5,
    y: 345.5,
  },
  {
    x: 210.5,
    y: 395.5,
  },
  {
    x: 696.5,
    y: 345.5,
  },
  {
    x: 696.5,
    y: 395.5,
  },
  {
    x: 92.5,
    y: 440.5,
  },
  {
    x: 292.5,
    y: 403.5,
  },
  {
    x: 750,
    y: 134.5,
  },
];
let manArea = {
  top: [
    {
      x: 143.5,
      y: 215.5,
    },
    {
      x: 777.5,
      y: 315.5,
    },
  ],
  bottom: [
    {
      x: 148.5,
      y: 470.5,
    },

    {
      x: 772.5,
      y: 629.5,
    },
  ],
};
let dropArea = [
  // trash
  {
    x: 250,
    y: 130,
  },
  {
    x: 265,
    y: 130,
  },
  // sink

  {
    x: 405,
    y: 125,
  },
  {
    x: 435,
    y: 125,
  },
  {
    x: 430,
    y: 135,
  },
  {
    x: 400,
    y: 135,
  },
  // besin
  {
    x: 340,
    y: 140,
  },
  // foods
  {
    x: 405,
    y: 412.5,
  },
  {
    x: 530,
    y: 412.5,
  },
  {
    x: 405,
    y: 348.5,
  },
  {
    x: 530,
    y: 348.5,
  },
];
let moveableArea = {
  pll: 150,
  plr: 795,
  plt: 173,
  plb: 600,
  plbl: 160,
  plbr: 770,
  plbt: 280,
  plbb: 440,
};

// Texts
let greatings = [
  "Good job!",
  "Great!",
  "You did it!",
  "Keep Going!",
  "You are doing great!",
  "Way to go!",
  "Fantastic!",
  "Great Work!",
];
let fruitText = [
  "Keep your workspace clean and safe by disposing of fruit\npeels and scraps in the sink away from your cooking area.",
  "To prevent cross-contamination, discard fruit leftovers\ninto the sink instead of near your food preparation area.",
  "Keep your cooking area tidy and hygienic by moving fruit\nscraps to the sink, away from where you're preparing your meal.",
];
let readyToServeText = [
  "It's important to keep cooked food away from raw food to prevent\ncross-contamination. Separate them on different plates or trays.",
  "To avoid spreading germs, always keep cooked food separate \nfrom raw food. Use separate utensils and cutting boards for each.",
  "Keep cooked and raw foods apart to prevent the spread of bacteria.\n Use separate areas of your kitchen for each.",
  "To keep your meals safe and delicious, always store cooked and raw foods\nseparately. This helps prevent the transfer of harmful bacteria.",
];
let washingHandText = [
  "Clean hands are healthy hands! Use soap and water\nto wash away those germs.",
  "Don't forget to wash your hands thoroughly with soap\nand water to keep yourself and others healthy.",
  "Give those hands a good scrub with soap and water to\nget rid of any germs lurking around.",
  "Keep those hands clean and germ-free by washing them\nwith soap and water regularly",
];
let distractText = [
  "Do you like spicy food? ",
  "Have you ever tried skydiving?",
  "Do you believe in aliens?",
  "Have you ever been on a rollercoaster?",
  "Do you like pineapple on pizza? ",
  "Do you like to read books?",
  "Are you a fan of coffee?",
  "Have you ever gone camping?",
  "Do you enjoy watching sports?",
  "Have you ever tried sushi?",
  "Do you prefer sweet or savory foods?",
  "Do you like to dance?",
  "Have you ever been to a concert?",
  "Do you like to sing?",
];
function reset() {
  okeyPressed = false;
  player = undefined;
  page = 2;
  step = 1;
  chatBoxOn = true;
  randomN = true;
  score = 0;
  bonus = 100;
  foods = [];
  fruits = [];
  drops = [];
  mans = [];
  wasteFoods = [];
}
