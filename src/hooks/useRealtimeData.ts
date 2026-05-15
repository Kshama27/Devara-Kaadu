import { useState, useEffect } from 'react';
import { 
  collection, 
  onSnapshot, 
  query, 
  orderBy,
  getDocs,
  setDoc,
  doc,
  writeBatch
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { SAMPLE_GROVES } from '../constants';

export interface GroveData {
  id: string;
  name: string;
  type: string;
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

export interface SpeciesData {
  id: string;
  commonName: string;
  scientificName: string;
  localName: string;
  category: string;
  description: string;
  medicinalUses: string;
  ritualUses: string;
  imageUrl: string;
  kannadaName?: string;
  kannadaDescription?: string;
  kannadaMedicinal?: string;
  kannadaRitual?: string;
}

export interface StoryData {
  id: string;
  title: string;
  content: string;
  region: string;
  deity?: string;
  imageUrl?: string;
  audio?: boolean;
  kannadaTitle?: string;
  kannadaContent?: string;
}

const SAMPLE_SPECIES: SpeciesData[] = [
  {
    id: 's1',
    commonName: 'Indian Banyan',
    scientificName: 'Ficus benghalensis',
    localName: 'Alaada Mara',
    category: 'Tree',
    description: 'A massive evergreen tree with aerial roots that become additional trunks. Known for its cooling effects and extreme longevity.',
    medicinalUses: 'The milky latex is used for dysentery and toothaches. Roots are considered strengthening.',
    ritualUses: 'Sacred to Lord Shiva; often the site of village councils (Panchayats).',
    imageUrl: 'https://images.unsplash.com/photo-1596701062351-8c2c14d1fdd0?w=800',
    kannadaName: 'ಆಲದ ಮರ',
    kannadaDescription: 'ಬೃಹತ್ ನಿತ್ಯಹರಿದ್ವರ್ಣ ಮರವಾಗಿದ್ದು, ಇದು ಗಾಳಿಯಲ್ಲಿನ ಬೇರುಗಳನ್ನು ಹೊಂದಿದೆ. ಇದು ತಂಪಾದ ಪರಿಣಾಮ ಮತ್ತು ದೀರ್ಘಾಯುಷ್ಯಕ್ಕೆ ಹೆಸರುವಾಸಿಯಾಗಿದೆ.',
    kannadaMedicinal: 'ಇದರ ಹಾಲಿನಂತಹ ರಸವನ್ನು ಅತಿಸಾರ ಮತ್ತು ಹಲ್ಲು ನೋವಿಗೆ ಬಳಸಲಾಗುತ್ತದೆ. ಬೇರುಗಳು ಶಕ್ತಿವರ್ಧಕವೆಂದು ಪರಿಗಣಿಸಲಾಗಿದೆ.',
    kannadaRitual: 'ಶಿವನಿಗೆ ಪವಿತ್ರವಾದುದು; ಗ್ರಾಮ ಪಂಚಾಯತಿಗಳು ಇಲ್ಲಿ ನಡೆಯುತ್ತವೆ.'
  },
  {
    id: 's2',
    commonName: 'Holy Basil',
    scientificName: 'Ocimum tenuiflorum',
    localName: 'Tulasi',
    category: 'Herb',
    description: 'An aromatic medicinal plant considered the most sacred of all herbs in Karnataka.',
    medicinalUses: 'Boosts immunity, treats respiratory distress, and reduces stress levels.',
    ritualUses: 'Kept in every household; worshipped for prosperity and environment purification.',
    imageUrl: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=800',
    kannadaName: 'ತುಳಸಿ',
    kannadaDescription: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಅತ್ಯಂತ ಪವಿತ್ರವೆಂದು ಪರಿಗಣಿಸಲ್ಪಟ್ಟ ಸುಗಂಧಭರಿತ ಔಷಧೀಯ ಸಸ್ಯ.',
    kannadaMedicinal: 'ರೋಗನಿರೋಧಕ ಶಕ್ತಿಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ, ಉಸಿರಾಟದ ತೊಂದರೆಗಳನ್ನು ಗುಣಪಡಿಸುತ್ತದೆ ಮತ್ತು ಒತ್ತಡವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
    kannadaRitual: 'ಪ್ರತಿ ಮನೆಯಲ್ಲೂ ಬೆಳೆಸಲಾಗುತ್ತದೆ; ಸಮೃದ್ಧಿ ಮತ್ತು ಪರಿಸರ ಶುದ್ಧೀಕರಣಕ್ಕಾಗಿ ಪೂಜಿಸಲಾಗುತ್ತದೆ.'
  },
  {
    id: 's3',
    commonName: 'Neem Tree',
    scientificName: 'Azadirachta indica',
    localName: 'Bevu',
    category: 'Medicinal',
    description: 'The "Village Pharmacy" tree, every part of which has deep ecological and medicinal value.',
    medicinalUses: 'Powerful antiseptic, antifungal, and treatment for skin disorders.',
    ritualUses: 'Leaves are consumed during Ugadi festival to represent the bitterness of life.',
    imageUrl: 'https://images.unsplash.com/photo-1588610582236-09292a14e6d4?w=800',
    kannadaName: 'ಬೇವು',
    kannadaDescription: 'ಪ್ರತಿ ಭಾಗವೂ ಪರಿಸರ ಮತ್ತು ಔಷಧೀಯ ಮೌಲ್ಯವನ್ನು ಹೊಂದಿರುವ "ಗ್ರಾಮದ ಔಷಧಾಲಯ" ಮರ.',
    kannadaMedicinal: 'ಶಕ್ತಿಯುತ ನಂಜುನಿರೋಧಕ, ಶಿಲೀಂಧ್ರ ವಿರೋಧಿ ಮತ್ತು ಚರ್ಮದ ಕಾಯಿಲೆಗಳಿಗೆ ಚಿಕಿತ್ಸೆ.',
    kannadaRitual: 'ಜೀವನದ ಕಹಿಯನ್ನು ಪ್ರತಿನಿಧಿಸಲು ಯುಗಾದಿ ಹಬ್ಬದಂದು ಎಲೆಗಳನ್ನು ಸೇವಿಸಲಾಗುತ್ತದೆ.'
  }
];

const SAMPLE_STORIES: StoryData[] = [
  {
    id: 't1',
    title: 'The Guardian of Hulidevaru',
    kannadaTitle: 'ಹುಲಿದೇವರ ರಕ್ಷಕ',
    content: `## The Tiger Deity of the Sacred Grove
In the dense forests of Kodagu, there exists a grove dedicated to **Hulidevaru**, the Tiger God. Ancient legend tells of a village elder who saved a wounded tiger from a trap set by outsiders...`,
    kannadaContent: `## ಹುಲಿದೇವರು: ದೇವರ ಕಾಡಿನ ರಕ್ಷಕ
ಕೊಡಗಿನ ದಟ್ಟ ಕಾಡುಗಳಲ್ಲಿ ಹುಲಿ ದೇವರಿಗೆ ಅರ್ಪಿತವಾದ ಒಂದು ಕಾಡಿದೆ. ಇದನ್ನು ಹುಲಿದೇವರ ಕಾಡು ಎನ್ನಲಾಗುತ್ತದೆ...`,
    region: 'Kodagu',
    deity: 'Hulidevaru',
    imageUrl: 'https://images.unsplash.com/photo-1542224566-6e85f2e6772f?w=800',
    audio: true
  },
  {
    id: 't2',
    title: 'The Curse of the Silver Fern',
    kannadaTitle: 'ಬೆಳ್ಳಿ ಜರೀಗಿಡದ ಶಾಪ',
    content: `## Why the Water Never Dries
Centuries ago, a king tried to build a palace by clearing the sacred groves at the river's source. The village goddess, **Vanadurga**, appeared and warned...`,
    kannadaContent: `## ನೀರು ಏಕೆ ಬತ್ತುವುದಿಲ್ಲ?
ಶತಮಾನಗಳ ಹಿಂದೆ, ಒಬ್ಬ ರಾಜ ನದಿಯ ಮೂಲದಲ್ಲಿರುವ ದೇವರ ಕಾಡನ್ನು ಕಡಿಯಲು ಪ್ರಯತ್ನಿಸಿದನು. ಆಗ ವನದುರ್ಗೆ ಪ್ರತ್ಯಕ್ಷಳಾಗಿ ಎಚ್ಚರಿಸಿದಳು...`,
    region: 'Western Ghats',
    deity: 'Vanadurga',
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
    audio: true
  },
  {
    id: 't3',
    title: 'The Rain-Bringer of Kaavu',
    kannadaTitle: 'ಮಳೆ ತರುವ ಕಾವು',
    content: `## The Symbiosis of Fog and Forest
In the high ridges of Sirsi, the ancient giants of the forest catch the passing clouds. The elders say that the grove 'squeezes' the clouds to feed the subterranean spirits during the dry months.`,
    kannadaContent: `## ಮಂಜು ಮತ್ತು ಕಾಡಿನ ಸಹಬಾಳ್ವೆ
ಶಿರಸಿಯ ಎತ್ತರದ ಬೆಟ್ಟಗಳಲ್ಲಿ, ಕಾಡಿನ ಪುರಾತನ ಮರಗಳು ಹಾದುಹೋಗುವ ಮೋಡಗಳನ್ನು ಹಿಡಿಯುತ್ತವೆ. ಒಣ ತಿಂಗಳುಗಳಲ್ಲಿ ಮೋಡಗಳಿಂದ ನೀರನ್ನು ಹಿಂಡಿ ಭೂಮಿಗೆ ನೀಡುತ್ತವೆ ಎಂಬ ನಂಬಿಕೆ ಇದೆ.`,
    region: 'Uttara Kannada',
    deity: 'Naga',
    imageUrl: 'https://images.unsplash.com/photo-1621570169694-8840b157476e?w=800',
    audio: true
  }
];

export function useRealtimeData() {
  const [groves, setGroves] = useState<GroveData[]>([]);
  const [species, setSpecies] = useState<SpeciesData[]>([]);
  const [stories, setStories] = useState<StoryData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const isForcedOffline = localStorage.getItem('devara_kaadu_force_offline') === 'true';

    if (isForcedOffline) {
      setGroves(SAMPLE_GROVES as any);
      setSpecies(SAMPLE_SPECIES);
      setStories(SAMPLE_STORIES);
      setLoading(false);
      return;
    }

    // Real-time listener for Groves
    const qGroves = query(collection(db, 'groves'), orderBy('name'));
    const unsubGroves = onSnapshot(qGroves, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as GroveData));
      if (data.length > 0) setGroves(data);
      else setGroves(SAMPLE_GROVES as any);
    });

    // Real-time listener for Species
    const qSpecies = query(collection(db, 'species'));
    const unsubSpecies = onSnapshot(qSpecies, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as SpeciesData));
      if (data.length > 0) setSpecies(data);
      else setSpecies(SAMPLE_SPECIES);
    });

    // Real-time listener for Stories
    const qStories = query(collection(db, 'stories'));
    const unsubStories = onSnapshot(qStories, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as StoryData));
      if (data.length > 0) setStories(data);
      else setStories(SAMPLE_STORIES);
    });

    setLoading(false);

    return () => {
      unsubGroves();
      unsubSpecies();
      unsubStories();
    };
  }, []);

  // Utility to seed data (only if empty and user is authorized - simplified here)
  const seedInitialData = async () => {
    try {
      const batch = writeBatch(db);
      
      // Only seed if empty (minimal check)
      const groveSnap = await getDocs(collection(db, 'groves'));
      if (groveSnap.empty) {
        SAMPLE_GROVES.forEach(g => {
          const ref = doc(collection(db, 'groves'), g.id);
          batch.set(ref, g);
        });
      }

      const speciesSnap = await getDocs(collection(db, 'species'));
      if (speciesSnap.empty) {
        SAMPLE_SPECIES.forEach(s => {
          const ref = doc(collection(db, 'species'), s.id);
          batch.set(ref, s);
        });
      }

      await batch.commit();
      console.log('Seed successful');
    } catch (err) {
      console.error('Seed failed', err);
    }
  };

  return { groves, species, stories, loading, seedInitialData };
}
