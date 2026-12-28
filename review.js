// Spaced review: when a question comes back, and how well it is known.
(function (root) {
  const DAY = 24 * 60 * 60 * 1000;
  const DAYS = [1, 3, 7, 14, 30]; // days until the next review, by box 1..5
  const MASTER = DAYS.length;

  // seen[id] = [latest answer (1 or 0), time, box (0..MASTER), due time].
  // Older saves only had [right, time]; turn those into a sensible first box.
  function cleanEntry(value) {
    if (!Array.isArray(value) || (value[0] !== 0 && value[0] !== 1) || !Number.isFinite(value[1])) return null;
    const right = value[0], time = value[1];
    let box = Number.isInteger(value[2]) && value[2] >= 0 ? Math.min(MASTER, value[2]) : (right ? 1 : 0);
    if (!right) box = 0;
    else if (box === 0) box = 1;
    const due = Number.isFinite(value[3]) ? value[3] : time + (box ? DAYS[box - 1] * DAY : 0);
    return [right, time, box, due];
  }

  function schedule(previous, ok, now = Date.now()) {
    if (!ok) return [0, now, 0, now]; // missed: due again right away
    const old = cleanEntry(previous);
    const box = Math.min(MASTER, (old ? old[2] : 0) + 1);
    return [1, now, box, now + DAYS[box - 1] * DAY];
  }

  const isDue = (entry, now = Date.now()) => !!entry && entry[3] <= now;
  const mastery = (entry) => !entry ? "new" : entry[2] >= MASTER ? "mastered" : entry[2] >= 2 ? "reviewing" : "learning";

  root.Review = { DAY, DAYS, MASTER, cleanEntry, schedule, isDue, mastery };
})(globalThis);
