export const therapists = [
  {
    therapistId: 't1',
    name: 'Dr. Sarah Chen',
    bio: 'Licensed clinical psychologist specializing in anxiety disorders and mindfulness-based therapy. I work with individuals to develop practical coping strategies.',
    specialties: ['Anxiety', 'Mindfulness', 'CBT'],
    demographics: ['LGBTQ+ Affirmative', 'Asian Cultural Competence'],
    sessionFormats: ['video', 'chat', 'audio'],
    available: true,
    avatar: null,
    licensingInfo: 'Licensed in CA, NY',
    availability: [
      { day: 'Monday', slots: ['10:00 AM', '2:00 PM', '4:00 PM'] },
      { day: 'Wednesday', slots: ['11:00 AM', '3:00 PM'] },
      { day: 'Friday', slots: ['9:00 AM', '1:00 PM', '5:00 PM'] }
    ]
  },
  {
    therapistId: 't2',
    name: 'Marcus Rodriguez',
    bio: 'Trauma-informed therapist with expertise in EMDR and somatic approaches. I create a safe space for healing from life\'s challenges.',
    specialties: ['Trauma', 'EMDR', 'Somatic Therapy'],
    demographics: ['Bilingual (Spanish)', 'Latino Cultural Competence'],
    sessionFormats: ['video', 'audio'],
    available: true,
    avatar: null,
    licensingInfo: 'Licensed in TX, CA',
    availability: [
      { day: 'Tuesday', slots: ['9:00 AM', '1:00 PM'] },
      { day: 'Thursday', slots: ['10:00 AM', '2:00 PM', '6:00 PM'] },
      { day: 'Saturday', slots: ['11:00 AM', '3:00 PM'] }
    ]
  },
  {
    therapistId: 't3',
    name: 'Dr. Emily Thompson',
    bio: 'Couples and family therapist using emotionally focused therapy (EFT) to strengthen relationships and improve communication.',
    specialties: ['Couples Therapy', 'Family Therapy', 'EFT'],
    demographics: ['LGBTQ+ Affirmative', 'Family Systems'],
    sessionFormats: ['video', 'chat'],
    available: false,
    avatar: null,
    licensingInfo: 'Licensed in NY, NJ',
    availability: [
      { day: 'Monday', slots: ['1:00 PM', '3:00 PM'] },
      { day: 'Wednesday', slots: ['10:00 AM', '4:00 PM'] },
      { day: 'Friday', slots: ['2:00 PM'] }
    ]
  },
  {
    therapistId: 't4',
    name: 'Dr. Aisha Patel',
    bio: 'Specialist in depression, cultural identity, and life transitions. I integrate traditional therapy with mindfulness and cultural sensitivity.',
    specialties: ['Depression', 'Cultural Identity', 'Life Transitions'],
    demographics: ['South Asian Cultural Competence', 'Multicultural'],
    sessionFormats: ['video', 'chat', 'audio'],
    available: true,
    avatar: null,
    licensingInfo: 'Licensed in CA, WA',
    availability: [
      { day: 'Tuesday', slots: ['11:00 AM', '3:00 PM', '5:00 PM'] },
      { day: 'Thursday', slots: ['9:00 AM', '1:00 PM'] },
      { day: 'Saturday', slots: ['10:00 AM', '2:00 PM'] }
    ]
  },
  {
    therapistId: 't5',
    name: 'Jordan Kim',
    bio: 'Non-binary therapist specializing in LGBTQ+ issues, gender identity, and anxiety. I provide affirming care in a judgment-free environment.',
    specialties: ['LGBTQ+ Issues', 'Gender Identity', 'Anxiety'],
    demographics: ['LGBTQ+ Affirmative', 'Non-binary', 'Korean Cultural Competence'],
    sessionFormats: ['video', 'chat'],
    available: true,
    avatar: null,
    licensingInfo: 'Licensed in OR, WA',
    availability: [
      { day: 'Monday', slots: ['12:00 PM', '4:00 PM'] },
      { day: 'Wednesday', slots: ['9:00 AM', '2:00 PM'] },
      { day: 'Friday', slots: ['11:00 AM', '3:00 PM'] }
    ]
  }
];

export const issueOptions = [
  { value: 'anxiety', label: 'Anxiety & Stress' },
  { value: 'depression', label: 'Depression & Mood' },
  { value: 'trauma', label: 'Trauma & PTSD' },
  { value: 'relationships', label: 'Relationship Issues' },
  { value: 'family', label: 'Family & Parenting' },
  { value: 'identity', label: 'Identity & Self-Esteem' },
  { value: 'transitions', label: 'Life Transitions' },
  { value: 'grief', label: 'Grief & Loss' },
  { value: 'addiction', label: 'Addiction & Recovery' },
  { value: 'work', label: 'Work & Career Stress' }
];

export const demographicOptions = [
  { value: 'lgbtq', label: 'LGBTQ+ Affirmative' },
  { value: 'poc', label: 'People of Color' },
  { value: 'women', label: 'Women\'s Issues' },
  { value: 'men', label: 'Men\'s Issues' },
  { value: 'teens', label: 'Teens & Young Adults' },
  { value: 'seniors', label: 'Seniors' },
  { value: 'religious', label: 'Religious/Spiritual' },
  { value: 'cultural', label: 'Cultural Competence' }
];

export const sessionFormatOptions = [
  { value: 'video', label: 'Video Sessions' },
  { value: 'chat', label: 'Text Chat' },
  { value: 'audio', label: 'Audio Calls' }
];

// AI Compatibility Algorithm (Mock)
export const calculateCompatibility = (userPreferences, therapist) => {
  let score = 0;
  let maxScore = 0;

  // Issue matching (40% weight)
  maxScore += 40;
  const issueMatch = userPreferences.issues?.some(issue => 
    therapist.specialties.some(specialty => 
      specialty.toLowerCase().includes(issue.toLowerCase()) ||
      issue.toLowerCase().includes(specialty.toLowerCase())
    )
  );
  if (issueMatch) score += 40;

  // Demographic matching (30% weight)
  maxScore += 30;
  const demoMatch = userPreferences.demographics?.some(demo => 
    therapist.demographics.some(tDemo => 
      tDemo.toLowerCase().includes(demo.toLowerCase()) ||
      demo.toLowerCase().includes(tDemo.toLowerCase())
    )
  );
  if (demoMatch) score += 30;

  // Session format matching (20% weight)
  maxScore += 20;
  const formatMatch = userPreferences.sessionFormats?.some(format => 
    therapist.sessionFormats.includes(format)
  );
  if (formatMatch) score += 20;

  // Availability bonus (10% weight)
  maxScore += 10;
  if (therapist.available) score += 10;

  return Math.round((score / maxScore) * 100);
};