export const GROVE_TYPES = ["Kaavu", "Bana", "Nagabana", "Devarabana", "Kans"] as const;
export type GroveType = typeof GROVE_TYPES[number];

export interface Grove {
  id: string;
  name: string;
  type: GroveType;
  district: string;
  location: { lat: number; lng: number };
  images: string[];
  biodiversityScore: number;
  waterSources: string;
  traditionalSignificance: string;
  scientificImportance: string;
  deity: string;
  rituals: string;
  flora: string[];
  fauna: string[];
  carbonAbsorption: string;
}

export const SAMPLE_GROVES: Grove[] = [
  {
    id: "1",
    name: "Irupu Sacred Grove",
    type: "Devarabana",
    district: "Kodagu",
    location: { lat: 12.0305, lng: 75.9525 },
    images: ["https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800"],
    biodiversityScore: 92,
    waterSources: "Irupu Falls tributary",
    traditionalSignificance: "Dedicated to Lord Rameshwara, pilgrims visit before trekking to Brahmagiri.",
    scientificImportance: "Home to endangered Malabar Large-spotted Civets and rare orchids.",
    deity: "Lord Rameshwara",
    rituals: "Annual temple fair during Shivaratri, strict no-cutting policy.",
    flora: ["Artocarpus hirsutus", "Ficus benghalensis", "Mesua ferrea"],
    fauna: ["Malabar Giant Squirrel", "Great Indian Hornbill", "King Cobra"],
    carbonAbsorption: "Estimated 250 tons/year"
  },
  {
    id: "2",
    name: "Bailur Nagabana",
    type: "Nagabana",
    district: "Udupi",
    location: { lat: 13.3409, lng: 74.7421 },
    images: ["https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&q=80&w=800"],
    biodiversityScore: 85,
    waterSources: "Perennial pond at the center",
    traditionalSignificance: "Ancient serpent worship site, believed to protect the coastal village from storms.",
    scientificImportance: "Crucial micro-habitat for endemic amphibians and soil microorganisms.",
    deity: "Naga Devatha",
    rituals: "Naga Panchami celebrations with milk offerings and folk songs.",
    flora: ["Terminalia arjuna", "Pandanus", "Wild Nutmeg"],
    fauna: ["Green Vine Snake", "Bullfrog", "Nightjars"],
    carbonAbsorption: "Estimated 120 tons/year"
  },
  {
    id: "3",
    name: "Talakaveri Forest",
    type: "Kaavu",
    district: "Kodagu",
    location: { lat: 12.3872, lng: 75.4879 },
    images: ["https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&q=80&w=800"],
    biodiversityScore: 98,
    waterSources: "Birthplace of River Kaveri",
    traditionalSignificance: "The most sacred grove in Kodagu, where the Goddess Kaveri manifested.",
    scientificImportance: "Primary shola-grassland ecosystem, vital for watershed management.",
    deity: "Goddess Kaveri",
    rituals: "Tula Sankramana - holy dip in the temple pond.",
    flora: ["Shola Trees", "Rhododendron nilagiricum", "Kurunji"],
    fauna: ["Nilgiri Langur", "Barking Deer", "Emerald Dove"],
    carbonAbsorption: "Estimated 500 tons/year"
  },
  {
    id: "4",
    name: "Kuntukunja Kaavu",
    type: "Kaavu",
    district: "Dakshina Kannada",
    location: { lat: 12.8712, lng: 75.1235 },
    images: ["https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=800"],
    biodiversityScore: 89,
    waterSources: "Seasonal stream and perennial marsh",
    traditionalSignificance: "Associated with the local 'Daiva' worship, where nature and spirits are one.",
    scientificImportance: "Relic rainforest patch with high concentration of Dipterocarpus trees.",
    deity: "Panjurli Daiva",
    rituals: "Kola ceremonies held in the clearing, forbidden to enter with footwear.",
    flora: ["Dipterocarpus indicus", "Vateria indica", "Wild Cinnamon"],
    fauna: ["Malabar Pit Viper", "Grey Hornbill", "Flying Squirrel"],
    carbonAbsorption: "Estimated 180 tons/year"
  },
  {
    id: "5",
    name: "Gerusoppa Sacred Forest",
    type: "Kans",
    district: "Uttara Kannada",
    location: { lat: 14.2345, lng: 74.8321 },
    images: ["https://images.unsplash.com/photo-1544084944-15269ec7b5a0?auto=format&fit=crop&q=80&w=800"],
    biodiversityScore: 95,
    waterSources: "Sharavathi River basin influence",
    traditionalSignificance: "Ancient evergreen 'Kan' forest managed for centuries for non-timber forest produce.",
    scientificImportance: "Vital for preventing soil erosion in the steep Sahyadri slopes.",
    deity: "Forest Mother (Vana Devatha)",
    rituals: "Honey collection rituals involve seeking permission from the trees.",
    flora: ["Hopea ponga", "Syzygium travancoricum", "Garcinia"],
    fauna: ["Lion-tailed Macaque", "Black Panther (rare)", "Malabar Whistling Thrush"],
    carbonAbsorption: "Estimated 420 tons/year"
  }
];
