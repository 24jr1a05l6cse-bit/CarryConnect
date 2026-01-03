import { config } from 'dotenv';
config();

import '@/ai/flows/match-requests-with-travelers.ts';
import '@/ai/flows/calculate-traveler-reward.ts';