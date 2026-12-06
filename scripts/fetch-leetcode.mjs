import { writeFileSync } from 'node:fs';

const USERNAME = 'Kartik1510m';

const query = `
query userProfileCalendar($username: String!) {
  matchedUser(username: $username) {
    userCalendar {
      streak
      totalActiveDays
      submissionCalendar
    }
  }
}`;

const res = await fetch('https://leetcode.com/graphql', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Referer: 'https://leetcode.com' },
  body: JSON.stringify({ query, variables: { username: USERNAME } }),
});

if (!res.ok) throw new Error('HTTP ' + res.status);
const json = await res.json();
const cal = json?.data?.matchedUser?.userCalendar;
if (!cal) throw new Error('User not found or profile is private');

writeFileSync('leetcode.json', JSON.stringify({
  username: USERNAME,
  streak: cal.streak,
  totalActiveDays: cal.totalActiveDays,
  calendar: JSON.parse(cal.submissionCalendar),
  updated: new Date().toISOString(),
}, null, 2));

console.log('Saved leetcode.json');