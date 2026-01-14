export default function HomePage() {
  return (
    <main className="relative min-h-screen flex items-center justify-center p-6 bg-home-ai bg-cover bg-center">
      
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      <figure className="relative md:flex bg-slate-100/90 rounded-xl p-8 md:p-0 dark:bg-slate-800/90 max-w-3xl z-10">
        <img
          className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto"
          src="/aiv3.jpg"
          alt="AI Product"
          width="384"
          height="512"
        />

        <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
          <blockquote>
            <p className="text-lg font-medium">
              “Our AI products automate workflows, enhance decision-making,
              and deliver real business intelligence.”
            </p>
          </blockquote>

          <figcaption className="font-bold">
            <div className="text-sky-600 dark:text-sky-400">
              AI Automation Suite
            </div>
            <div className="text-slate-700 dark:text-slate-500">
              Chatbots • Predictive Analytics • NLP Engines
            </div>
          </figcaption>
        </div>
      </figure>
    </main>
  );
}
