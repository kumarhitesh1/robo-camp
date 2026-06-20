import { Check } from 'lucide-react';
import { learningOutcomes } from '../data/workshop';

function LearningOutcomes() {
  return (
    <section className="bg-ink py-20 text-paper">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="font-mono text-xs tracking-widest text-spark">WHAT_THEY_WILL_LEARN</p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Learning Outcomes</h2>
        </div>

        <ul className="mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {learningOutcomes.map((outcome) => (
            <li key={outcome.id} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-servo/15 text-servo">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              <span className="text-paper/85">{outcome.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default LearningOutcomes;