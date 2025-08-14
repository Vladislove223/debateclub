import { DebateResult } from '@/lib/types';

export function DebateViewer({ result }: { result: DebateResult }) {
  const Section = ({ title, children }:{title:string, children:React.ReactNode}) => (
    <section className="mb-8">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <div className="grid gap-4">{children}</div>
    </section>
  );

  const Card = ({ title, text }:{title:string, text:string}) => (
    <div className="rounded-xl border p-4 bg-white shadow-sm">
      <div className="text-sm font-medium mb-1 text-neutral-600">{title}</div>
      <div className="prose prose-neutral max-w-none whitespace-pre-wrap">{text}</div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="text-sm text-neutral-600">Motion</div>
      <h1 className="text-2xl font-bold">{result.motion}</h1>

      <Section title="Openings">
        <Card title="Pro" text={result.openings.pro} />
        <Card title="Con" text={result.openings.con} />
      </Section>

      <Section title="Rebuttals">
        <Card title="Pro" text={result.rebuttals.pro} />
        <Card title="Con" text={result.rebuttals.con} />
      </Section>

      <Section title="Cross Examination">
        <div className="grid gap-4">
          <div className="rounded-xl border p-4 bg-white shadow-sm">
            <div className="text-sm font-medium mb-1">Pro → Con</div>
            <ul className="list-disc pl-5 space-y-2">
              {result.cross_examination.pro_to_con.map((qa, i) => (
                <li key={i}>
                  <div className="font-medium">{qa.question}</div>
                  <div className="text-neutral-700 whitespace-pre-wrap">{qa.answer}</div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border p-4 bg-white shadow-sm">
            <div className="text-sm font-medium mb-1">Con → Pro</div>
            <ul className="list-disc pl-5 space-y-2">
              {result.cross_examination.con_to_pro.map((qa, i) => (
                <li key={i}>
                  <div className="font-medium">{qa.question}</div>
                  <div className="text-neutral-700 whitespace-pre-wrap">{qa.answer}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section title="Closings">
        <Card title="Pro" text={result.closings.pro} />
        <Card title="Con" text={result.closings.con} />
      </Section>

      <Section title="Evidence Cards">
        <div className="grid gap-4">
          <div className="rounded-xl border p-4 bg-white shadow-sm">
            <div className="text-sm font-medium mb-1">Pro Evidence</div>
            <ul className="list-disc pl-5 space-y-2">
              {result.evidence_cards.pro.map((e,i)=>(
                <li key={i}><span className="font-medium">{e.claim}</span>
                  <div className="text-neutral-700">{e.sources.join(' · ')}</div></li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border p-4 bg-white shadow-sm">
            <div className="text-sm font-medium mb-1">Con Evidence</div>
            <ul className="list-disc pl-5 space-y-2">
              {result.evidence_cards.con.map((e,i)=>(
                <li key={i}><span className="font-medium">{e.claim}</span>
                  <div className="text-neutral-700">{e.sources.join(' · ')}</div></li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section title="Moderator Feedback">
        <div className="rounded-xl border p-4 bg-white shadow-sm">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>Logic: {result.feedback.logic}/10</div>
            <div>Evidence: {result.feedback.evidence}/10</div>
            <div>Clarity: {result.feedback.clarity}/10</div>
            <div>Civility: {result.feedback.civility}/10</div>
          </div>
          <div className="mt-3">
            <div className="text-sm font-medium mb-1">Notes</div>
            <ul className="list-disc pl-5 space-y-1">
              {result.feedback.notes.map((n,i)=>(<li key={i}>{n}</li>))}
            </ul>
          </div>
          <div className="mt-3">
            <div className="text-sm font-medium mb-1">Improvements</div>
            <ul className="list-disc pl-5 space-y-1">
              {result.feedback.improvements.map((n,i)=>(<li key={i}>{n}</li>))}
            </ul>
          </div>
          <div className="mt-3 font-semibold">Verdict: {result.feedback.verdict.toUpperCase()}</div>
        </div>
      </Section>
    </div>
  );
}
