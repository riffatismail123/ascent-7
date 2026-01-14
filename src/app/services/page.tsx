export default function ServicesPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <figure className="md:flex bg-yellow-200 rounded-xl p-8 md:p-0 dark:bg-slate-600 max-w-3xl">
        <img
          className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto"
          src="/Ai serv.jpeg"
          alt="AI Services"
          width="384"
          height="512"
          
        />

        <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
          <blockquote>
            <p className="text-lg font-medium">
              “We provide enterprise-grade AI services tailored for
              startups and large organizations.”
            </p>
          </blockquote>

          <figcaption className="font-bold">
            <div className="text-sky-500 dark:text-sky-400">
              AI Consulting & Development
            </div>
            <div className="text-slate-700 dark:text-slate-500">
              Custom Models • AI Chatbots • Automation Pipelines
            </div>
          </figcaption>
        </div>
      </figure>
    </main>
  );
}
