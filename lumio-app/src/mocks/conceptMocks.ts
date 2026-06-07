import { ConceptSummary, ScanAnalyzeResponse, ConceptSearchResult } from '../types/api';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/** All 14 Tier 1 concepts for the home screen grid */
export const mockConcepts: ConceptSummary[] = [
  { concept_id: 'human-heart', concept_name: 'Human Heart', category: 'Biology', icon_url: '' },
  { concept_id: 'human-brain', concept_name: 'Human Brain', category: 'Biology', icon_url: '' },
  { concept_id: 'human-eye', concept_name: 'Eye', category: 'Biology', icon_url: '' },
  { concept_id: 'dna', concept_name: 'DNA', category: 'Biology', icon_url: '' },
  { concept_id: 'plant-cell', concept_name: 'Plant Cell', category: 'Biology', icon_url: '' },
  { concept_id: 'animal-cell', concept_name: 'Animal Cell', category: 'Biology', icon_url: '' },
  { concept_id: 'atom', concept_name: 'Atom', category: 'Chemistry', icon_url: '' },
  { concept_id: 'water-molecule', concept_name: 'Water Molecule', category: 'Chemistry', icon_url: '' },
  { concept_id: 'benzene', concept_name: 'Benzene', category: 'Chemistry', icon_url: '' },
  { concept_id: 'carbon-atom', concept_name: 'Carbon Atom', category: 'Chemistry', icon_url: '' },
  { concept_id: 'electric-motor', concept_name: 'Electric Motor', category: 'Physics', icon_url: '' },
  { concept_id: 'solar-system', concept_name: 'Solar System', category: 'Astronomy', icon_url: '' },
  { concept_id: 'earth', concept_name: 'Earth', category: 'Geography', icon_url: '' },
  { concept_id: 'volcano', concept_name: 'Volcano', category: 'Geography', icon_url: '' },
];

/** Mock analyze response for a Tier 1 concept */
export async function mockAnalyze(textInput: string): Promise<ScanAnalyzeResponse> {
  await delay(1500);

  return {
    concept_id: 'human-heart',
    concept_name: 'Human Heart',
    user_input_normalized: textInput,
    summary: 'The human heart is a muscular organ roughly the size of a fist, located slightly left of center in the chest. It pumps blood through the circulatory system, delivering oxygen and nutrients to every cell.',
    key_facts: [
      'Beats approximately 100,000 times per day',
      'Pumps about 2,000 gallons of blood daily',
      'Has four chambers: two atria and two ventricles',
      'The right side pumps blood to the lungs, the left to the body',
      'Electrical signals from the sinoatrial node control the heartbeat',
    ],
    model_tier: 1,
    model_url: 'https://storage.lumio.dev/models/heart.glb',
    generation_job_id: null,
  };
}

/** Mock concept search */
export async function mockSearchConcepts(query: string): Promise<ConceptSearchResult[]> {
  await delay(300);
  const q = query.toLowerCase();
  return mockConcepts
    .filter(c =>
      c.concept_name.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q)
    )
    .map(c => ({
      concept_id: c.concept_id,
      concept_name: c.concept_name,
      category: c.category,
      match_score: c.concept_name.toLowerCase().startsWith(q) ? 1.0 : 0.6,
    }));
}
