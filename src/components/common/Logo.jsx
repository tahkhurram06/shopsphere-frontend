// Brand logo. globals.css shows the version that matches the current theme.
// Pass the height and display classes, e.g. className="h-10 flex".
export default function Logo({ mark = false, className = '' }) {
  const name = mark ? 'mark' : 'logo';

  return (
    <span className={`shrink-0 ${className}`}>
      {['light', 'dark'].map((theme) => (
        <img
          key={theme}
          src={`/${name}-${theme}.png`}
          alt="ShopSphere"
          width={mark ? 128 : 519}
          height={160}
          className={`logo-${theme} h-full w-auto`}
        />
      ))}
    </span>
  );
}
