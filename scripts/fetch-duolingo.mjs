import { writeFileSync } from 'node:fs';

const USERNAME = 'KARTIKMISHRA1510';
const LEVEL = '10.7'; // edit by hand when it changes

const res = await fetch(`https://www.duolingo.com/2017-06-30/users?username=${USERNAME}`, {
  headers: { 'User-Agent': 'Mozilla/5.0' },
});
if (!res.ok) throw new Error('HTTP ' + res.status);

const json = await res.json();
const user = json?.users?.[0];
if (!user) throw new Error('User not found or profile is hidden');

const course =
  user.courses?.find((c) => c.learningLanguage === user.learningLanguage) || user.courses?.[0];

writeFileSync('duolingo.json', JSON.stringify({
  username: USERNAME,
  course: course?.title ?? 'Japanese',
  streak: user.streak,
  totalXp: user.totalXp,
  level: LEVEL,
  updated: new Date().toISOString(),
}, null, 2));

console.log('Saved duolingo.json');     