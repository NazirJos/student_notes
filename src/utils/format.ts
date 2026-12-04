const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;

export function formatRelativeTime(timestamp: number): string {
  const diff = Date.now() - timestamp;
  if (diff < MINUTE) return 'Just now';
  if (diff < HOUR) return `${Math.floor(diff / MINUTE)}m ago`;
  if (diff < 24 * HOUR) return `${Math.floor(diff / HOUR)}h ago`;
  if (diff < 48 * HOUR) return 'Yesterday';
  return new Date(timestamp).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export function getCourseCode(courseName: string): string {
  const cleaned = courseName.trim();
  if (!cleaned) return 'NOTE';
  const beforeSeparator = cleaned.split(/\s+[-–—:]\s+/)[0]?.trim() || cleaned;
  const code = beforeSeparator.split(/\s+/)[0] || beforeSeparator;
  return code.replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 10) || 'NOTE';
}

export function getSemesterLabel(date = new Date()): string {
  const month = date.getMonth();
  const term = month >= 7 ? 'Fall' : month >= 4 ? 'Summer' : 'Spring';
  return `${term} ${date.getFullYear()}`;
}

export function truncate(text: string, maxLength = 80): string {
  const singleLine = text.replace(/\s+/g, ' ').trim();
  if (singleLine.length <= maxLength) return singleLine;
  return `${singleLine.slice(0, maxLength - 1).trimEnd()}…`;
}
