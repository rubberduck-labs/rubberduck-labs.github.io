import { featured, others } from '../data/customers';

export function ImpactSection() {
  return (
    <section id="impact" className="py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-2xl md:text-3xl font-bold text-custom-dark dark:text-white mb-4">Her er vi</h1>
          <p className="text-lg text-custom-dark/80 dark:text-white/80">
            Vi jobber med noen av Norges mest spennende bedrifter
          </p>
        </div>

        <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-xl divide-y divide-gray-200 dark:divide-zinc-700">
          {featured.map((c) => (
            <div key={c.name} className="grid gap-4 md:grid-cols-[180px_1fr] md:gap-10 items-center p-6 md:p-8">
              <div className="flex items-center justify-start md:justify-center h-16">
                <div className="bg-white rounded-lg px-2 py-1 flex items-center">
                  <img
                    src={c.logo}
                    alt={c.name}
                    loading="lazy"
                    className={c.tall ? 'h-16 w-auto max-w-[120px] object-contain' : 'h-11 w-auto max-w-[160px] object-contain'}
                  />
                </div>
              </div>
              <p className="text-custom-dark/80 dark:text-white/80 leading-relaxed">{c.text}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-12 mb-4 text-sm font-semibold uppercase tracking-widest text-custom-dark/70 dark:text-white/70">
          Og mange flere, her er noen av dem
        </h2>
        <ul className="grid grid-cols-2 md:grid-cols-5 gap-px bg-gray-200 dark:bg-zinc-700 rounded-2xl overflow-hidden shadow-xl">
          {others.map((c) => (
            <li key={c.name} className="bg-white flex items-center justify-center h-28 px-6">
              <img
                src={c.logo}
                alt={c.name}
                loading="lazy"
                className={c.tall ? 'h-16 w-auto max-w-[65%] object-contain' : 'h-11 w-auto max-w-[80%] object-contain'}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
