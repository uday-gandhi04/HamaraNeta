import 'dotenv/config';
import mongoose from 'mongoose';

import Politician from './models/Politician.js';
import Constituency from './models/Constituency.js';
import Term from './models/Term.js';
import Metric from './models/Metric.js';
import Source from './models/Source.js';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('MONGODB_URI is required to seed the database.');
}

const slug = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

async function seed() {
  await mongoose.connect(MONGODB_URI);

  await Promise.all([
    Politician.deleteMany({}),
    Constituency.deleteMany({}),
    Term.deleteMany({}),
    Metric.deleteMany({}),
    Source.deleteMany({}),
  ]);

  const assembly = await Constituency.create({
    name: 'Jalgaon (Jamod)',
    slug: slug('jalgaon-jamod'),
    type: 'ASSEMBLY',
    state: 'Maharashtra',
    district: 'Buldhana',
    assemblyNumber: 21,
    localities: ['Shegaon'],
  });

  const lokSabha = await Constituency.create({
    name: 'Buldhana',
    slug: slug('buldhana'),
    type: 'LOKSABHA',
    state: 'Maharashtra',
    district: 'Buldhana',
    localities: ['Shegaon'],
  });

  const [sanjay, prataprao] = await Politician.create([
    {
      name: 'Sanjay Kute',
      slug: 'sanjay-kute',
      type: 'MLA',
      party: {
        name: 'Bharatiya Janata Party',
        abbreviation: 'BJP',
      },
      biography:
        'Pilot profile. Detailed biography will be populated from verified public records.',
    },
    {
      name: 'Prataprao Jadhav',
      slug: 'prataprao-jadhav',
      type: 'MP',
      party: {
        name: 'Shiv Sena',
        abbreviation: 'SHS',
      },
      biography:
        'Pilot profile. Detailed biography will be populated from verified public records.',
    },
  ]);

  const [kuteTerm, jadhavTerm] = await Term.create([
    {
      politicianId: sanjay._id,
      constituencyId: assembly._id,
      office: 'MLA',
      electionYear: 2019,
      startDate: new Date('2019-11-23'),
      endDate: new Date('2024-11-22'),
      party: 'BJP',
      status: 'COMPLETED',
      dataConfidence: 'HIGH',
    },
    {
      politicianId: prataprao._id,
      constituencyId: lokSabha._id,
      office: 'MP',
      electionYear: 2019,
      startDate: new Date('2019-05-30'),
      endDate: new Date('2024-06-05'),
      party: 'Shiv Sena',
      status: 'COMPLETED',
      dataConfidence: 'HIGH',
    },
  ]);

  const [prsKute, prsJadhav] = await Source.create([
    {
      title: 'Sanjay Shriram Kute — MLA Track',
      publisher: 'PRS Legislative Research',
      type: 'SECONDARY',
      url: 'https://prsindia.org/mlatrack/sanjay-shriram-kute',
      reliability: 'HIGH',
    },
    {
      title: 'Prataprao Ganpatrao Jadhav — MP Track',
      publisher: 'PRS Legislative Research',
      type: 'SECONDARY',
      url: 'https://prsindia.org/mptrack/17-lok-sabha/jadhav-prataprao-ganpatrao',
      reliability: 'HIGH',
    },
  ]);

  await Metric.create([
    {
      politicianId: sanjay._id,
      termId: kuteTerm._id,
      category: 'LEGISLATIVE',
      metric: 'attendancePercentage',
      value: 82.6,
      benchmark: {
        stateAverage: 83.5,
      },
      sourceId: prsKute._id,
      confidence: 'HIGH',
      verified: true,
    },
    {
      politicianId: sanjay._id,
      termId: kuteTerm._id,
      category: 'LEGISLATIVE',
      metric: 'questionsAsked',
      value: 13,
      benchmark: {
        stateAverage: 204.8,
      },
      sourceId: prsKute._id,
      confidence: 'HIGH',
      verified: true,
    },
    {
      politicianId: prataprao._id,
      termId: jadhavTerm._id,
      category: 'LEGISLATIVE',
      metric: 'attendancePercentage',
      value: 71,
      benchmark: {
        nationalAverage: 79,
        stateAverage: 74,
      },
      sourceId: prsJadhav._id,
      confidence: 'HIGH',
      verified: true,
    },
    {
      politicianId: prataprao._id,
      termId: jadhavTerm._id,
      category: 'LEGISLATIVE',
      metric: 'questionsAsked',
      value: 473,
      benchmark: {
        nationalAverage: 210,
        stateAverage: 386,
      },
      sourceId: prsJadhav._id,
      confidence: 'HIGH',
      verified: true,
    },
    {
      politicianId: prataprao._id,
      termId: jadhavTerm._id,
      category: 'LEGISLATIVE',
      metric: 'debates',
      value: 48,
      benchmark: {
        nationalAverage: 46.7,
        stateAverage: 57.6,
      },
      sourceId: prsJadhav._id,
      confidence: 'HIGH',
      verified: true,
    },
  ]);

  console.log(
    'Seed complete. Constituencies:',
    assembly.name,
    lokSabha.name
  );

  console.log(
    'Politicians:',
    sanjay.name,
    prataprao.name
  );
}

seed()
  .then(() => mongoose.disconnect())
  .catch(async (error) => {
    console.error(error);
    await mongoose.disconnect();
    process.exit(1);
  });