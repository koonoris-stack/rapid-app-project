export interface Recipe {
  id: number;
  title: string;
  time: string;
  rating: number;
  creator: string;
  creatorLocation?: string;
  image: string;
  saved?: boolean;
  ingredients?: { name: string; amount: string }[];
  steps?: string[];
}

export const recipes: Recipe[] = [
  {
    id: 1,
    title: "Traditional spare ribs baked",
    time: "20 min",
    rating: 4.0,
    creator: "Chef John",
    creatorLocation: "Lagos, Nigeria",
    image: "/images/food/dish-1.png",
    saved: true,
    ingredients: [
      { name: "Tomatoes", amount: "500g" },
      { name: "Cabbage", amount: "300g" },
      { name: "Taco", amount: "300g" },
      { name: "Slice Bread", amount: "300g" },
      { name: "Onion", amount: "200g" },
      { name: "Garlic", amount: "100g" },
    ],
    steps: [
      "Lorem ipsum tempor incididunt ut labore et dolore,in voluptate velit esse cillum dolore eu fugiat nulla pariatur?",
      "Lorem ipsum tempor incididunt ut labore et dolore,in voluptate velit esse cillum dolore eu fugiat nulla pariatur?\nTempor incididunt ut labore et dolorem,in voluptate velit esse cillum dolore eu fugiat nulla pariatur?",
      "Lorem ipsum tempor incididunt ut labore et dolore,in voluptate velit esse cillum dolore eu fugiat nulla pariatur?",
      "Lorem ipsum tempor incididunt ut labore et dolore eu fugiat nulla pariatur?",
    ],
  },
  {
    id: 2,
    title: "Lamb chops with fruity couscous and mint...",
    time: "20 min",
    rating: 4.5,
    creator: "Toby Melo",
    creatorLocation: "Abuja, Nigeria",
    image: "/images/food/recipe-1.png",
    saved: false,
    ingredients: [
      { name: "Lamb Chops", amount: "400g" },
      { name: "Couscous", amount: "250g" },
      { name: "Mint Leaves", amount: "50g" },
      { name: "Dried Fruit", amount: "100g" },
      { name: "Lemon", amount: "1pc" },
    ],
    steps: [
      "Season the lamb chops with salt, pepper, and olive oil. Let rest for 15 minutes.",
      "Grill the lamb chops for 4-5 minutes on each side for medium-rare.",
      "Prepare couscous according to package directions, fluff with fork.",
      "Mix couscous with dried fruit, mint, and lemon juice. Serve alongside lamb.",
    ],
  },
  {
    id: 3,
    title: "Spice roasted chicken with flavored rice",
    time: "20 min",
    rating: 4.0,
    creator: "Mark Kevin",
    creatorLocation: "London, UK",
    image: "/images/food/dish-3.png",
    saved: true,
    ingredients: [
      { name: "Chicken", amount: "1kg" },
      { name: "Rice", amount: "400g" },
      { name: "Cumin", amount: "20g" },
      { name: "Paprika", amount: "15g" },
      { name: "Onion", amount: "200g" },
      { name: "Garlic", amount: "50g" },
    ],
    steps: [
      "Rub chicken with cumin, paprika, salt, and pepper. Roast at 200C for 45 minutes.",
      "Saute onion and garlic in olive oil until soft. Add rice and toast for 2 minutes.",
      "Add chicken broth and cook rice until tender. Fluff with fork.",
      "Serve roasted chicken over flavored rice with fresh herbs.",
    ],
  },
  {
    id: 4,
    title: "Chinese style egg fried rice with sliced pork...",
    time: "15 min",
    rating: 4.5,
    creator: "Kim Wilson",
    creatorLocation: "Beijing, China",
    image: "/images/food/dish-4.png",
    saved: false,
    ingredients: [
      { name: "Rice", amount: "500g" },
      { name: "Eggs", amount: "3pcs" },
      { name: "Pork Loin", amount: "300g" },
      { name: "Soy Sauce", amount: "30ml" },
      { name: "Spring Onion", amount: "50g" },
    ],
    steps: [
      "Cook rice and let it cool completely. Slice pork into thin strips.",
      "Scramble eggs in a hot wok and set aside.",
      "Stir-fry pork until golden, add rice and soy sauce.",
      "Toss in scrambled eggs and spring onions. Serve hot.",
    ],
  },
  {
    id: 5,
    title: "Lamb chops with fruity couscous and mint...",
    time: "20 min",
    rating: 4.0,
    creator: "Toby Melo",
    creatorLocation: "Lagos, Nigeria",
    image: "/images/food/dish-2.png",
    saved: false,
  },
  {
    id: 6,
    title: "Traditional spare ribs baked",
    time: "20 min",
    rating: 4.5,
    creator: "Chef John",
    creatorLocation: "Lagos, Nigeria",
    image: "/images/food/dish-5.png",
    saved: false,
  },
  {
    id: 7,
    title: "Spicy chicken burger with French fries",
    time: "20 min",
    rating: 4.0,
    creator: "Laura Wilson",
    creatorLocation: "Lagos, Nigeria",
    image: "/images/food/dish-1.png",
    saved: true,
    ingredients: [
      { name: "Tomatoes", amount: "500g" },
      { name: "Cabbage", amount: "300g" },
      { name: "Taco", amount: "300g" },
      { name: "Slice Bread", amount: "300g" },
    ],
    steps: [
      "Lorem ipsum tempor incididunt ut labore et dolore,in voluptate velit esse cillum dolore eu fugiat nulla pariatur?",
      "Lorem ipsum tempor incididunt ut labore et dolore,in voluptate velit esse cillum dolore eu fugiat nulla pariatur?\nTempor incididunt ut labore et dolorem,in voluptate velit esse cillum dolore eu fugiat nulla pariatur?",
      "Lorem ipsum tempor incididunt ut labore et dolore,in voluptate velit esse cillum dolore eu fugiat nulla pariatur?",
    ],
  },
  {
    id: 8,
    title: "Spicy fried rice mix chicken bali",
    time: "20 min",
    rating: 4.0,
    creator: "Nancy Hero",
    creatorLocation: "Jakarta, Indonesia",
    image: "/images/food/dish-5.png",
    saved: true,
    ingredients: [
      { name: "Rice", amount: "400g" },
      { name: "Chicken", amount: "300g" },
      { name: "Chili", amount: "50g" },
      { name: "Garlic", amount: "30g" },
      { name: "Soy Sauce", amount: "30ml" },
    ],
    steps: [
      "Cook rice and let cool. Dice chicken into small pieces.",
      "Stir-fry chicken with garlic and chili until cooked through.",
      "Add cold rice and soy sauce, toss until well combined.",
      "Garnish with fried shallots and serve hot.",
    ],
  },
];
