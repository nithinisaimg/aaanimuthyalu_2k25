export type AlbumCategory =
  | "Trips & Visits"
  | "College & Activities"
  | "Celebrations"
  | "Other Memories";

export type CategoryFilter = "All" | AlbumCategory;

export interface Album {
  title: string;
  category: AlbumCategory;
  url: string;
}

export const CATEGORIES: readonly CategoryFilter[] = [
  "All",
  "Trips & Visits",
  "College & Activities",
  "Celebrations",
  "Other Memories",
] as const;

export const albums: Album[] = [
  {
    title: "ISKON VISIT",
    category: "Trips & Visits",
    url: "https://drive.google.com/drive/folders/1-Q1PW2ygZ0QbcnhivKqSnuPMJHTJrO-p?usp=drive_link",
  },
  {
    title: "RAGI GUDDA AND LALBAGH",
    category: "Trips & Visits",
    url: "https://drive.google.com/drive/folders/161Yod3Zoi_3zYd7XCmi7_f0v9Wgfbxw-?usp=drive_link",
  },
  {
    title: "BANGLORE PALACE",
    category: "Trips & Visits",
    url: "https://drive.google.com/drive/folders/1B39106ptCk7evbb-jAT7zi13BdeoyreT?usp=drive_link",
  },
  {
    title: "PAJJYA BIRTHDAY 2K25",
    category: "Celebrations",
    url: "https://drive.google.com/drive/folders/1mTlEPcco6g2hnB7T-eIOfgwC-vu8gFZJ?usp=drive_link",
  },
  {
    title: "SCR ORGANIC FARMING",
    category: "College & Activities",
    url: "https://drive.google.com/drive/folders/1P61x82WLvlRZF0PXMAMwQFd5yGRUwYOo?usp=drive_link",
  },
  {
    title: "SCR TRIP TALAKADU",
    category: "Trips & Visits",
    url: "https://drive.google.com/drive/folders/1ryNqJOYvwcK0uOSLwZ83HMIdeLbace3g?usp=drive_link",
  },
  {
    title: "SCR WATER CONSERVATION",
    category: "College & Activities",
    url: "https://drive.google.com/drive/folders/17guq3MHMWRHesy2xSCs37IVbmLEYPbUj?usp=drive_link",
  },
  {
    title: "ETHNIC 2K25",
    category: "College & Activities",
    url: "https://drive.google.com/drive/folders/1vBWb-EB8W4yLOW3bK2noClqaeqWM8VPu?usp=drive_link",
  },
  {
    title: "DJ 2K25",
    category: "College & Activities",
    url: "https://drive.google.com/drive/folders/1AGTb1ZmK9o66jLhCP8fkafFPNsK4qzI5?usp=drive_link",
  },
  {
    title: "HOLI 2K25",
    category: "Celebrations",
    url: "https://drive.google.com/drive/folders/1YEk1kYAM8Gu3tL-adzbzJajkX69kRZTt?usp=drive_link",
  },
  {
    title: "FUN WORLD",
    category: "Trips & Visits",
    url: "https://drive.google.com/drive/folders/19vWXZj_kJsjAu7qWz6l1cXfaqi-n8eeD?usp=drive_link",
  },
  {
    title: "ARCHITHA BIRTHDAY 2K25",
    category: "Celebrations",
    url: "https://drive.google.com/drive/folders/1I1-3YHsd3hWixtiaxASenZjeMiRkuWHh?usp=drive_link",
  },
  {
    title: "THURENALLI FOREST",
    category: "Trips & Visits",
    url: "https://drive.google.com/drive/folders/1UTqGegTSv7tmxtexU2rodiyaGAT86iJU?usp=drive_link",
  },
];
