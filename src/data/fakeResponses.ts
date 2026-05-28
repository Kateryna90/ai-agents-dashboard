import type { Category } from '../types';

const RESPONSES: Record<Category, string[]> = {
  Productivity: [
    "I've blocked focus time on your calendar for tomorrow morning.",
    'Here are the three tasks I think you should prioritize today.',
    "I summarized the thread — looks like a decision is needed by Friday.",
    "Drafted a reply for you. Want me to send it or tweak the tone?",
    'I noticed two meetings overlap — should I reschedule the smaller one?',
    "Your inbox has 4 items that look high-priority. Want me to triage them?",
    "I cleared 12 low-signal notifications. Nothing important was missed.",
    "Reminder set. I'll ping you 15 minutes before it starts.",
  ],
  Code: [
    "I spotted a potential null-pointer issue on line 42. Want me to draft a fix?",
    "Looks like this function isn't covered by tests. Should I generate a few?",
    'Your PR has 3 review comments. The blocking one is about the auth flow.',
    "Build passed on main. Coverage went up 0.4%.",
    "I reproduced the bug locally — it only triggers when the cache is cold.",
    "Two dependencies have security patches available. Want me to bump them?",
    "Refactor suggestion: this 80-line method could be split into 3 smaller ones.",
    'The deploy is healthy. Error rate is flat, latency p95 is stable.',
  ],
  Writing: [
    "Here's a tighter version — cut about 30% of the words without losing meaning.",
    "I'd lead with the customer story instead of the metric. Want me to swap them?",
    "The tone feels a bit formal for the audience. Should I make it more conversational?",
    "Three headline options ready. The second one tests strongest on clarity.",
    "Spotted two passive-voice sentences. Suggested rewrites are below.",
    "The opening hook works well. The conclusion could land harder — try a call to action?",
    "I generated 5 social variants from this post. Want to see them?",
    "Reading level is grade 11. Should I bring it down to grade 8 for a wider audience?",
  ],
  Research: [
    "Found 8 recent sources on this topic. The top 3 are most relevant.",
    "Two of these papers contradict each other — want me to dig into why?",
    "Here's a synthesis of the key findings, with citations.",
    "Competitor X just shipped something similar last week. Worth a look?",
    "The data suggests a clear pattern after Q2 2025. I can chart it out.",
    "I cross-checked the claim — it's accurate, but the sample size is small.",
    "Three open questions emerged from this review. Should I prioritize them?",
    "Most cited paper in this space is from 2024. I summarized it for you.",
  ],
  Finance: [
    "Your spend is 12% under budget this month — mostly from lower cloud costs.",
    "I flagged 3 expenses that look like duplicates. Want to review them?",
    "Cash runway is currently 14 months at the present burn rate.",
    "Invoice #1042 is 18 days overdue. Should I send a polite reminder?",
    "Categorized 27 transactions this morning. Two need your review.",
    "Q1 forecast updated. Revenue is tracking 4% above plan.",
    "Detected an unusual charge from a vendor you haven't used before.",
    "All invoices for last month are reconciled. No discrepancies.",
  ],
};

export function pickFakeResponse(category: Category): string {
  const pool = RESPONSES[category];
  return pool[Math.floor(Math.random() * pool.length)];
}
