import { cacaoSnapshot, quoteDirection } from "@/lib/cacao-snapshot";

export default function CacaoSnapshot() {
  const snapshot = cacaoSnapshot;
  const paragraphs = snapshot.marketNote
    .split(/\n\n+/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.length > 0);

  return (
    <section id="snapshot" className="section" aria-labelledby="snapshot-title">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <span className="eyebrow">Market intelligence</span>
          <h2 id="snapshot-title" className="h2">
            <span className="snapshot-title-lead">Weekly Cameroon cacao</span>{" "}
            <span className="accent snapshot-title-accent">&amp; EUDR snapshot.</span>
          </h2>
        </div>

        <div className="snapshot" data-reveal>
          <div className="snapshot-meta">
            <p>{snapshot.issue.label}</p>
            <p>{snapshot.issue.note}</p>
          </div>

          <div className="snapshot-board">
            {snapshot.quotes.map((quote) => {
              const direction = quoteDirection(quote.change);
              const changeClass = direction ? `snapshot-change snapshot-change--${direction}` : "snapshot-change";
              return (
                <article key={quote.id} className="snapshot-quote">
                  <h3>{quote.venue}</h3>
                  <p className="snapshot-asof">{quote.asOf}</p>
                  <p className="snapshot-value">{quote.value}</p>
                  {quote.change || quote.detail ? (
                    <p className={changeClass}>
                      {quote.change ? <span>{quote.change}</span> : null}
                      {quote.change && quote.detail ? (
                        <span className="snapshot-dot" aria-hidden="true">
                          ·
                        </span>
                      ) : null}
                      {quote.detail ? <span className="snapshot-detail">{quote.detail}</span> : null}
                    </p>
                  ) : null}
                </article>
              );
            })}

            <article className="snapshot-quote snapshot-quote--origin">
              <h3>{snapshot.origin.label}</h3>
              <p className="snapshot-asof">{snapshot.origin.asOf}</p>
              <dl className="snapshot-points">
                {snapshot.origin.points.map((point) => (
                  <div key={point.basis}>
                    <dt>{point.basis}</dt>
                    <dd>{point.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="snapshot-origin-note">Public ONCC bulletin — not an Elementum offer.</p>
            </article>
          </div>

          <div className="snapshot-eudr">
            <div className="snapshot-eudr-label">
              <h3>{snapshot.eudr.label}</h3>
              <p>{snapshot.eudr.regulation}</p>
            </div>
            <div className="snapshot-eudr-copy">
              <p className="snapshot-eudr-headline">{snapshot.eudr.headline}</p>
              <p>{snapshot.eudr.detail}</p>
            </div>
          </div>

          <div className="snapshot-note">
            <h3>Market note</h3>
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="snapshot-sources">
            <p>{snapshot.sources}</p>
            <p>{snapshot.disclaimer}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
