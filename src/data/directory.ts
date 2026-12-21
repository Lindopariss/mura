export type DirectoryLink = {
  label: string;
  href: string;
};

export type DirectoryArtist = {
  name: string;
  city: "Johannesburg" | "Durban" | "Cape Town";
  category: "Heritage" | "Contemporary & Street";
  medium: string;
  note: string;
  links: DirectoryLink[];
};

export const directoryFilters = ["All", "Johannesburg", "Durban", "Cape Town", "Heritage"] as const;

export const directory: DirectoryArtist[] = [
  {
    name: "Mmakgabo Helen Sebidi",
    city: "Johannesburg",
    category: "Heritage",
    medium: "Painting (pastel, acrylic, oil), collage, clay sculpture",
    note: "Born in 1943 in Marapyane near Hammanskraal and based in Johannesburg, Sebidi paints large, densely layered figures drawn from rural life, ancestral knowledge and the dislocations of apartheid. She was the first black woman to win the Standard Bank Young Artist Award (1989) and received the Order of Ikhamanga in Silver in 2004.",
    links: [{ label: "Artist profile", href: "https://ccac.concourttrust.org.za/artists/mmakgabo-helen-sebidi" }],
  },
  {
    name: "Giffy Duminy",
    city: "Durban",
    category: "Contemporary & Street",
    medium: "Self-taught muralist; wildlife and marine murals",
    note: "Giffy paints the wildlife of KwaZulu-Natal at life size: bees, dassies, sunbirds, sea turtles and humpback whales. His December 2025 ocean mural on the Point beach pump station at Durban's North Breakwater was commissioned by the eThekwini Municipality's Architecture Department.",
    links: [{ label: "Instagram", href: "https://www.instagram.com/giffyartist/" }],
  },
  {
    name: "Shaun Oakley (That Damn Vandal)",
    city: "Durban",
    category: "Contemporary & Street",
    medium: "Graffiti, digital illustration, pop art",
    note: "Durban born and raised, Oakley brings over two decades of graffiti and a visual communications background into spray paint and crisp pop-art illustration. His murals anchor walls across Durban including the Florida Road precinct.",
    links: [{ label: "Official website", href: "https://thatdamnvandal.com/" }],
  },
  {
    name: "Sakhile Mhlongo",
    city: "Durban",
    category: "Contemporary & Street",
    medium: "Contemporary painter; large realistic portraits, painting on found fabric, street murals",
    note: "Born in Empangeni, raised in uMgababa and trained at the Durban University of Technology, Mhlongo is known for large realistic portraits that question stereotypes about African men and women. His solo exhibition Ukwembulwa – The Unearthing explored personal identity alongside street mural portraits in Durban's Rivertown Precinct.",
    links: [{ label: "Instagram", href: "https://www.instagram.com/sakhilemhlongoartist/" }],
  },
  {
    name: "Rasty (Rasty Knayles)",
    city: "Johannesburg",
    category: "Contemporary & Street",
    medium: "Graffiti, figurative painting, lettering",
    note: "Painting graffiti since 1999, Rasty moves between lettering, illustration and photorealism, and opened Grayscale in Braamfontein in 2007 as South Africa's dedicated graffiti supplies space. He launched Grayscale Gallery in 2010 and founded the City of Gold Urban Art Festival.",
    links: [{ label: "Artist page", href: "https://graysideproject.com/rasty/" }],
  },
  {
    name: "Dbongz Mahlathi",
    city: "Johannesburg",
    category: "Contemporary & Street",
    medium: "Street art and large-scale portrait murals",
    note: "From Mohlakeng west of Johannesburg, Dbongz began painting in 2008 and is known for towering portrait murals including a nearly eight-storey work in Maboneng. In Newtown he painted Jonas Gwangwa, Busi Mhlongo, Kippie Moeketsi, Sibongile Khumalo and Miriam Makeba across the city's public walls.",
    links: [{ label: "Artist profile", href: "https://baz-art.co.za/what-we-do/online-art-gallery/the-artists/dbongz" }],
  },
  {
    name: "Smoky Radebe",
    city: "Johannesburg",
    category: "Contemporary & Street",
    medium: "Independent painter; bold figurative and surreal paintings, commissioned murals",
    note: "Radebe works from Radebe Gallery on Vilakazi Street in Soweto, painting bold figurative scenes ranging from spaza shops to surreal encounters set against the Soweto Towers. His canvases have travelled directly from Soweto into private collections across the Americas, New Zealand and beyond.",
    links: [{ label: "Studio feature", href: "https://www.timeout.com/johannesburg/news/aliens-astronauts-and-art-in-soweto-071125" }],
  },
  {
    name: "Nardstar*",
    city: "Cape Town",
    category: "Contemporary & Street",
    medium: "Street artist and muralist; geometric murals, lettering, canvas works and prints",
    note: "Nardstar* paints women of colour, South African flora and fauna, and traditional lettering in a bold geometric style. Her public works include the 20-metre Ubuntu mural in Philippi and the 2025 Soweto Towers installation, and she founded Free the Walls to support mural production.",
    links: [{ label: "Official website", href: "https://nardstar.com/" }],
  },
  {
    name: "Falko One",
    city: "Cape Town",
    category: "Contemporary & Street",
    medium: "Graffiti pioneer and muralist; site-specific elephant murals",
    note: "Widely recognised as a pioneer of South African graffiti, Falko One paints vivid site-specific elephants shaped to fit staircases, walls and architectural angles. His works span Cape Town from the CBD to the Cape Flats and Muizenberg, as well as Johannesburg, Nkandla and Coffee Bay.",
    links: [{ label: "Instagram", href: "https://www.instagram.com/falko1graffiti/" }],
  },
];
