/** Text rebuild of the cup wordmark: bold grotesk CALMIO + italic serif CAFÉ. */
export default function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`whitespace-nowrap font-bold tracking-tight text-roast ${className}`}>
      CALMIO <span className="wordmark-serif font-semibold">CAFÉ</span>
    </span>
  );
}
