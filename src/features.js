export function formatCountdown(endTime, now) {
  const remaining = endTime - now;

  if (remaining <= 0) {
    return "Ended";
  }

  if (remaining < 60 * 1000) {
    return "under 1 min";
  }

  const totalMinutes = Math.floor(remaining / 60000);

  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;

  if (days > 0) {
    return `${days} d ${hours} h ${minutes} min`;
  }

  if (hours > 0) {
    return `${hours} h ${minutes} min`;
  }

  return `${minutes} min`;
}
