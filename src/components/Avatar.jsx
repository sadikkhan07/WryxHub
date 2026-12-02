const palettes = [
  ['#b8b3ff', '#7c68d9'],
  ['#ffb8d9', '#b75d9c'],
  ['#a8e6dc', '#428f89'],
  ['#ffd4a3', '#c77b45'],
  ['#a9c9ff', '#526bb4'],
  ['#d6b5ff', '#8055b5'],
  ['#f4b8ae', '#b85c57'],
  ['#c6e89c', '#6b9b4c'],
];

export default function Avatar({ name = 'W', color = 0, size = 40, status, className = '' }) {
  const index = typeof color === 'number' ? color % palettes.length : Math.abs([...String(color)].reduce((a, c) => a + c.charCodeAt(0), 0)) % palettes.length;
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <span
      className={`avatar ${className}`}
      style={{
        width: size,
        height: size,
        minWidth: size,
        '--avatar-a': palettes[index][0],
        '--avatar-b': palettes[index][1],
        fontSize: Math.max(10, size * 0.32),
      }}
      aria-label={name}
    >
      <span>{initials}</span>
      {status && <i className={`avatar__status avatar__status--${status}`} />}
    </span>
  );
}