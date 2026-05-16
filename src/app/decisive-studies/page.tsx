import { Citation } from "@/components/content/Citation";
import { TierBadge } from "@/components/content/TierBadge";
import { decisiveStudies } from "@/lib/data";

export default function DecisiveStudiesPage() {
  return (
    <main className="page-shell">
      <header className="article-header">
        <p className="eyebrow">Part IV</p>
        <h1>Decisive studies</h1>
        <p className="lede">Twenty-six papers and experiments that define what each claim must explain.</p>
      </header>
      <div style={{ overflowX: "auto" }}>
        <table className="parameter-table">
          <thead>
            <tr>
              <th>Entry</th>
              <th>Study</th>
              <th>Domain</th>
              <th>Tier</th>
              <th>DOI</th>
            </tr>
          </thead>
          <tbody>
            {decisiveStudies.map((study) => (
              <tr className="tier-content" data-tier={study.tier} key={study.section}>
                <td className="mono">{study.section}</td>
                <td>
                  <strong>{study.title}</strong>
                  <p>{study.why_decisive}</p>
                </td>
                <td>{study.domain}</td>
                <td>
                  <TierBadge tier={study.tier} justification={study.finding} />
                </td>
                <td>
                  <Citation doi={study.doi} label="CrossRef" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
