import { workshop } from '../data/workshop';

const specRows: { label: string; value: string }[] = [
  { label: 'AGE_GROUP', value: workshop.details.ageGroup },
  { label: 'DURATION', value: workshop.details.duration },
  { label: 'MODE', value: workshop.details.mode },
  { label: 'FEE', value: workshop.details.fee },
  { label: 'START_DATE', value: workshop.details.startDate },
];

function WorkshopDetails() {
  return (
    <section className="bg-paper py-20">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="text-center">
          <p className="font-mono text-xs tracking-widest text-signal">WORKSHOP_SPEC</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            Workshop Details
          </h2>
        </div>

        <div className="relative mt-12 rounded-2xl border-2 border-ink/10 bg-white p-2">
          <span className="absolute -left-1 -top-1 h-6 w-6 rounded-tl-lg border-l-2 border-t-2 border-signal" />
          <span className="absolute -top-1 -right-1 h-6 w-6 rounded-tr-lg border-r-2 border-t-2 border-signal" />
          <span className="absolute -bottom-1 -left-1 h-6 w-6 rounded-bl-lg border-b-2 border-l-2 border-signal" />
          <span className="absolute -bottom-1 -right-1 h-6 w-6 rounded-br-lg border-b-2 border-r-2 border-signal" />

          <dl className="divide-y divide-ink/10 px-4 py-2 sm:px-8">
            {specRows.map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-4 py-4 sm:py-5">
                <dt className="font-mono text-xs tracking-wide text-ink/50 sm:text-sm">
                  {row.label}
                </dt>
                <dd className="flex items-center font-display text-base font-semibold text-ink sm:text-lg">
                  {row.value}
                  {row.label === 'MODE' && (
                    <span className="ml-2 inline-block h-2 w-2 rounded-full bg-servo" />
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export default WorkshopDetails;