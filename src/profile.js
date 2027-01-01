// Persistent driver profile, career championship, personal bests, race history & medals
// Stored strictly offline in localStorage so Moto G45 keeps progress without any server.

const STORAGE_KEY = 'lumiere_profile_v1';

export const F1_POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];
export const CAR_NUMBERS = ['1', '4', '7', '11', '14', '16', '22', '23', '27', '44', '55', '63', '77', '88', '99'];

export const MEDAL_DEFS = [
  { id: 'first_race', label: 'LIGHTS OUT', desc: 'Complete your first race' },
  { id: 'podium', label: 'PODIUM', desc: 'Finish in the top 3' },
  { id: 'first_win', label: 'VICTORY', desc: 'Win a Grand Prix' },
  { id: 'speed_300', label: '300+ CLUB', desc: 'Hit 300 km/h in a race' },
  { id: 'rain_master', label: 'RAIN MASTER', desc: 'Finish top 5 in Rain' },
  { id: 'veteran', label: 'VETERAN', desc: 'Complete 5 races' },
  { id: 'season_pro', label: 'CONTENDER', desc: 'Score 50+ season points' },
];

export function getXpForLevel(level) {
  return 250 + Math.max(0, level - 1) * 150;
}

export function getLevelInfo(totalXp) {
  let xp = Math.max(0, Math.floor(totalXp || 0));
  let level = 1;
  while (level < 99) {
    const need = getXpForLevel(level);
    if (xp < need) {
      return { level, xpInLevel: xp, xpNeed: need, pct: Math.round((xp / need) * 100) };
    }
    xp -= need;
    level++;
  }
  return { level: 99, xpInLevel: xp, xpNeed: getXpForLevel(99), pct: 100 };
}

function defaultProfile() {
  return {
    name: 'DRIVER',
    number: '4',
    xp: 0,
    races: 0,
    wins: 0,
    podiums: 0,
    totalLaps: 0,
    topSpeedKmh: 0,
    bestLaps: {},   // trackId -> seconds
    career: {},     // trackId -> { bestPos, points, races, bestLap }
    history: [],    // newest first, max 12 entries
    medals: [],     // unlocked medal ids
  };
}

export function loadProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProfile();
    const parsed = JSON.parse(raw);
    return {
      ...defaultProfile(),
      ...parsed,
      bestLaps: parsed.bestLaps && typeof parsed.bestLaps === 'object' ? parsed.bestLaps : {},
      career: parsed.career && typeof parsed.career === 'object' ? parsed.career : {},
      history: Array.isArray(parsed.history) ? parsed.history : [],
      medals: Array.isArray(parsed.medals) ? parsed.medals : [],
    };
  } catch {
    return defaultProfile();
  }
}

export function saveProfile(profile) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {}
}

export function recordRaceResult(profile, entry) {
  const { trackId, trackName, weatherId, pos, laps, bestLap, topKmh, raceTime } = entry;
  const prevLvl = getLevelInfo(profile.xp).level;
  const pts = F1_POINTS[pos - 1] || 0;
  const cleanLaps = Math.max(1, Number(laps) || 1);
  const cleanTop = Math.round(Math.max(0, Number(topKmh) || 0));

  const finishXp = 60 + Math.max(0, (17 - pos) * 14) + cleanLaps * 18;
  const winBonus = pos === 1 ? 120 : pos <= 3 ? 60 : 0;
  const newBestLap = Boolean(
    bestLap && Number.isFinite(bestLap) && (!profile.bestLaps[trackId] || bestLap < profile.bestLaps[trackId])
  );
  const bestBonus = newBestLap ? 50 : 0;
  const xpGain = finishXp + winBonus + bestBonus;

  profile.xp = (profile.xp || 0) + xpGain;
  profile.races = (profile.races || 0) + 1;
  profile.totalLaps = (profile.totalLaps || 0) + cleanLaps;
  if (pos === 1) profile.wins = (profile.wins || 0) + 1;
  if (pos <= 3) profile.podiums = (profile.podiums || 0) + 1;
  if (cleanTop > (profile.topSpeedKmh || 0)) profile.topSpeedKmh = cleanTop;
  if (newBestLap) profile.bestLaps[trackId] = +bestLap.toFixed(3);

  const prevCareer = profile.career[trackId] || { bestPos: 99, points: 0, races: 0, bestLap: null };
  profile.career[trackId] = {
    bestPos: Math.min(prevCareer.bestPos, pos),
    points: Math.max(prevCareer.points, pts), // keeps highest F1 round score
    races: prevCareer.races + 1,
    bestLap: newBestLap ? +bestLap.toFixed(3) : prevCareer.bestLap,
  };

  profile.history.unshift({
    trackId,
    trackName,
    weatherId,
    pos,
    laps: cleanLaps,
    bestLap: bestLap && Number.isFinite(bestLap) ? +bestLap.toFixed(3) : null,
    topKmh: cleanTop,
    raceTime: raceTime && Number.isFinite(raceTime) ? +raceTime.toFixed(2) : null,
    pts,
    xp: xpGain,
    ts: Date.now(),
  });
  if (profile.history.length > 12) profile.history.length = 12;

  // Check medals
  const seasonPts = getSeasonSummary(profile).totalPoints;
  const newMedals = [];
  const unlock = (id) => {
    if (!profile.medals.includes(id)) {
      profile.medals.push(id);
      const def = MEDAL_DEFS.find((m) => m.id === id);
      if (def) newMedals.push(def);
    }
  };
  unlock('first_race');
  if (pos <= 3) unlock('podium');
  if (pos === 1) unlock('first_win');
  if (cleanTop >= 300) unlock('speed_300');
  if (weatherId === 'rain' && pos <= 5) unlock('rain_master');
  if (profile.races >= 5) unlock('veteran');
  if (seasonPts >= 50) unlock('season_pro');

  const newLvlInfo = getLevelInfo(profile.xp);
  saveProfile(profile);

  return {
    pos,
    pts,
    xpGain,
    newBestLap,
    leveledUp: newLvlInfo.level > prevLvl,
    prevLevel: prevLvl,
    levelInfo: newLvlInfo,
    newMedals,
  };
}

export function getSeasonSummary(profile) {
  const entries = Object.values(profile.career || {});
  let totalPoints = 0;
  let completedRounds = 0;
  let trophies = 0;
  for (const e of entries) {
    totalPoints += e.points || 0;
    if ((e.races || 0) > 0) completedRounds++;
    if (e.bestPos >= 1 && e.bestPos <= 3) trophies++;
  }
  return { totalPoints, completedRounds, trophies };
}

export function resetCareer(profile) {
  profile.career = {};
  saveProfile(profile);
}

export function clearAllStats(profile) {
  const fresh = defaultProfile();
  fresh.name = profile.name;
  fresh.number = profile.number;
  Object.assign(profile, fresh);
  saveProfile(profile);
}
