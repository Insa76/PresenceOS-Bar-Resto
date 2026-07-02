export type MenuItem = {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  category: string;
};

export const cocktails: MenuItem[] = [
  {
    id: "argentonic",
    name: "Argentonic",
    description:
      "Gin, Hesperidina, almíbar de mate cocido, tónica, pomelo y romero.",
    image: "argentonic.webp",
    price: 8000,
    category: "cocktails",
  },

  {
    id: "negroni",
    name: "Negroni",
    description:
      "Gin, Vermouth Rosso y Campari.",
    image: "negroni.webp",
    price: 7000,
    category: "cocktails",
  },

  {
    id: "feca",
    name: "Feca y Bochas",
    description:
      "Pineral, Caña Legui, cordial de naranjas y nueces tostadas, café.",
    image: "feca.webp",
    price: 8000,
    category: "cocktails",
  },
];