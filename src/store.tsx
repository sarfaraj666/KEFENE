import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
export const shades: Record<string, string> = {
  Espresso: "#493328",
  Black: "#242222",
  Ivory: "#ede3cf",
  Sand: "#c9b398",
  Charcoal: "#535150",
  Denim: "#55728b",
  Mist: "#a6bbc6",
  Olive: "#51543d",
  Grey: "#b3b3b3",
  Clay: "#6d3e2f",
  Stone: "#85867a",
  Cocoa: "#805339",
};
export const sizes = ["XS", "S", "M", "L", "XL"];
export const items = [
  [
    "Sculpted Wool Blazer",
    12900,
    "Outerwear",
    "Espresso",
    "Black",
    "A strong shoulder and a low button stance give this wool blazer its long, relaxed line.",
  ],
  [
    "Textured Knit Polo",
    4900,
    "Tops",
    "Ivory",
    "Sand",
    "An open collar and breathable cotton knit for warm afternoons.",
  ],
  [
    "Column Silk Dress",
    9900,
    "Dresses",
    "Black",
    "Cocoa",
    "Fluid silk falls from a clean boat neckline into a softly flared hem.",
  ],
  [
    "Relaxed Tailored Jacket",
    11900,
    "Outerwear",
    "Charcoal",
    "Black",
    "Light structure through the chest with room to layer over a fine knit.",
  ],
  [
    "Draped Satin Blouse",
    5900,
    "Tops",
    "Ivory",
    "Sand",
    "Soft folds at the neckline bring movement to this satin blouse.",
  ],
  [
    "Suede Flight Jacket",
    15900,
    "Outerwear",
    "Cocoa",
    "Espresso",
    "Velvety suede with ribbed trims and a close fit at the waist.",
  ],
  [
    "Belted Trench Coat",
    13900,
    "Outerwear",
    "Sand",
    "Espresso",
    "Double-breasted cotton twill with a generous collar and removable belt.",
  ],
  [
    "Washed Linen Shirt",
    4500,
    "Tops",
    "Black",
    "Charcoal",
    "Softly washed linen with a relaxed collar and a curved hem.",
  ],
].map(([name, price, category, a, b, description], id) => ({
  id,
  name: String(name),
  price: Number(price),
  category: String(category),
  colors: [String(a), String(b)],
  description: String(description),
  gender: id % 2 ? "Men" : "Women",
  sizes: sizes.slice(id % 2, id === 2 ? 4 : 5),
  popular: [5, 3, 8, 2, 7, 6, 1, 4][id],
}));
const runwayPieces: [string, number, string, string][] = [
  [
    "Merino Crewneck",
    6200,
    "Charcoal",
    "A soft, close-knit crew with a dropped shoulder and ribbed hem.",
  ],
  [
    "Relaxed Indigo Jeans",
    5600,
    "Denim",
    "Mid-wash denim with a relaxed leg and a soft break at the ankle.",
  ],
  [
    "Cloud Sweatshirt",
    4900,
    "Grey",
    "Brushed cotton jersey with a boxy cut and a neat crew neckline.",
  ],
  [
    "Pale Wide Jeans",
    5900,
    "Mist",
    "Washed blue denim with a wide leg and a long, easy drape.",
  ],
  [
    "Chestnut Pullover",
    6500,
    "Clay",
    "A cropped ribbed hem balances the volume of this warm knit.",
  ],
  [
    "Washed Graphite Jeans",
    5700,
    "Charcoal",
    "An understated grey wash with room through the thigh.",
  ],
  [
    "Ribbed Olive Knit",
    6900,
    "Olive",
    "Deep ribs and a generous sleeve give this knit its sculptural shape.",
  ],
  [
    "Cocoa Pleat Trousers",
    6100,
    "Cocoa",
    "Tailored pleats open into a fluid wide leg.",
  ],
  [
    "Heavy Cotton Tee",
    2900,
    "Ivory",
    "Dense cotton with a clean neckline and an extended sleeve.",
  ],
  [
    "Faded Barrel Jeans",
    6200,
    "Stone",
    "Vintage wash denim with a curved silhouette and deep pockets.",
  ],
  [
    "Midnight Box Tee",
    3100,
    "Black",
    "A wide, straight cut in smooth cotton jersey.",
  ],
  [
    "Light Wash Jeans",
    5600,
    "Mist",
    "Pale blue denim cut loose from the hip to the hem.",
  ],
  ["Ivory Button Shirt", 4900, "Ivory", "A pointed collar and soft sleeves frame a relaxed button front."],
  ["Charcoal Pleat Trousers", 6100, "Charcoal", "Deep front pleats fall into a generous wide leg."],
  ["Sleeveless Mock Neck", 3500, "Black", "A high neckline and fitted silhouette for layering."],
  ["Sand Palazzo Trousers", 5800, "Sand", "A high waist with a broad leg and soft front folds."],
  ["Cropped Olive Sweater", 6200, "Olive", "A textured crewneck with a short ribbed hem."],
  ["Dark Indigo Jeans", 5700, "Denim", "Contrast stitching traces the pockets of these dark jeans."],
  ["Cocoa Satin Shirt", 5900, "Cocoa", "A fluid shirt with a soft sheen and easy drape."],
  ["Ivory Tailored Trousers", 6400, "Ivory", "Clean tailoring with a long leg in warm ivory."],
  ["Grey Knit Cardigan", 5900, "Grey", "A round neck, tonal buttons and finely ribbed cuffs."],
  ["Black Straight Jeans", 5500, "Black", "A straight cut in washed black denim."],
  ["Clay Knit Polo", 4800, "Clay", "A soft collared knit in a warm earthy shade."],
  ["Stone Pleat Trousers", 6100, "Stone", "Relaxed pleats give these grey trousers room to move."],
];
runwayPieces.forEach(([name, price, color, description], i) =>
  items.push({
    name,
    price,
    description,
    id: 8 + i,
    gender: i < 12 ? "Men" : "Women",
    category: i % 2 ? "Trousers" : "Tops",
    colors: [color],
    sizes: sizes.slice(1),
    popular: 4,
  }),
);
export type Product = (typeof items)[number];
export const collections: Record<string, number[]> = {
  "New Arrivals": [0,1,2,3,8,10,12,14,20,22,24,26],
  "Best Sellers": [0,2,4,5,9,11,16,18,21,23,28,30],
  "Workwear": [0,3,4,6,7,15,20,23,26,28],
  "Off Duty": [1,5,7,8,10,12,14,16,18,24,28,30],
};
export type Line = { id: number; color: string; size: string; qty: number };
export const money = (n: number) => "₹" + n.toLocaleString("en-IN");
export const total = (bag: Line[]) =>
  bag.reduce((n, l) => n + l.qty * items[l.id].price, 0);
function useSaved<T>(key: string) {
  const [state, set] = useState<T[]>(() =>
    JSON.parse(localStorage.getItem(key) || "[]"),
  );
  useEffect(
    () => localStorage.setItem(key, JSON.stringify(state)),
    [state, key],
  );
  return [state, set] as const;
}
function useStore() {
  const [bag, setBag] = useSaved<Line>("cafin.bag"),
    [wish, setWish] = useSaved<number>("cafin.wish");
  const [panel, open] = useState(""),
    [quick, setQuick] = useState(items[0]),
    [variant, setVariant] = useState("");
  function add(l: Line) {
    const i = bag.findIndex(
      (x) => x.id === l.id && x.size === l.size && x.color === l.color,
    );
    setBag(
      i < 0
        ? [...bag, l]
        : bag.map((x, j) => (i === j ? { ...x, qty: x.qty + l.qty } : x)),
    );
    open("Shopping bag");
  }
  return {
    bag,
    setBag,
    wish,
    toggle: (id: number) =>
      setWish(wish.includes(id) ? wish.filter((x) => x !== id) : [...wish, id]),
    panel,
    open,
    quick,
    variant,
    buy: (p: Product, c: string) => {
      setQuick(p);
      setVariant(c);
      open("Quick add");
    },
    add,
  };
}
const Context = createContext<ReturnType<typeof useStore>>(null!);
export const useShop = () => useContext(Context);
export function Provider({ children }: { children: ReactNode }) {
  return <Context.Provider value={useStore()}>{children}</Context.Provider>;
}
