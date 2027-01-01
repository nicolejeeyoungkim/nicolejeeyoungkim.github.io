// Everything you're likely to edit lives here.
// Anything left as '' shows as a dashed "to add" label while draft is true,
// and disappears from the site when draft is false.
export const draft = false;

export const links = {
  linkedin: 'https://www.linkedin.com/in/nicolejeeyoungkim',
  tiktok: '',
  instagram: '',
  email: '', // use an address made for the site, not your personal one
};

// Turn on only once you've confirmed the 97% figure is OK to publish.
export const showErrorStat = false;

export const videos = [
  { title: 'How to buy your first home in Ontario, part 1', note: 'The honest version', series: 'Real numbers in Toronto', url: '', art: 'home' },
  { title: 'FHSA', note: 'The first home savings account', series: 'Real numbers in Toronto', url: '', art: 'jar' },
  { title: 'Internship income', note: 'What I earned as a student', series: 'Real numbers in Toronto', url: '', art: 'badge' },
  { title: 'New-grad budget', note: 'Where a first salary goes', series: 'Real numbers in Toronto', url: '', art: 'budget' },
];

export const series = [
  { name: 'Real numbers in Toronto', about: 'Pay, spending and buying a first home, using my own numbers.' },
  { name: 'First job advice', about: "What I'd tell someone who is just starting out." },
  { name: 'Mentee questions', about: 'One real question, always anonymous, and my honest answer.' },
];

// The five questions come from the August 2026 Toronto dbt Meetup talk.
export const steps = [
  { q: 'Did the money actually land?', a: 'Reconcile two systems that each keep their own record of the same transfer.' },
  { q: 'Which promotion does it count for?', a: 'Match each transfer to the enrolment window it falls inside, and exclude overlaps so nothing counts twice.' },
  { q: 'How much is the match?', a: "Apply that campaign's rules, then check for withdraw-and-redeposit patterns before anything is paid." },
  { q: 'Which account gets paid?', a: 'Rank eligible accounts in a separate, reusable model.' },
  { q: 'What does the client see?', a: 'Send the same result to in-app messages, so the payout and the message agree.' },
];

export const meetupPosts = [
  { label: 'Featured by dbt Labs', url: 'https://www.linkedin.com/posts/dbtlabs_december-dbt-meetups-ugcPost-7533682120163250176-v4AZ' },
  { label: 'August meetup, where I spoke', url: 'https://www.linkedin.com/feed/update/urn:li:activity:7497680186239549440/' },
  { label: 'November meetup, hosted at Wealthsimple', url: 'https://www.linkedin.com/posts/nicolejeeyoungkim_dbt-analyticsengineering-toronto-activity-7531778074078658560-Gwo3/' },
];

export const tools = ['dbt', 'SQL', 'Python', 'Snowflake', 'Redshift', 'Airflow', 'Temporal', 'Braze', 'Hightouch'];
