"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

const BROKER_WHATSAPP_NUMBER = "905019399346";

export default function Broker() {
  const { direction, t } = useLanguage();

  const whatsappMessage = t("broker.whatsAppMessage");

  const whatsappLink = `https://wa.me/${BROKER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage,
  )}`;

  const services = [
    {
      icon: "💬",
      title: t("broker.service1Title"),
      description: t("broker.service1Description"),
    },
    {
      icon: "🌐",
      title: t("broker.service2Title"),
      description: t("broker.service2Description"),
    },
    {
      icon: "🤝",
      title: t("broker.service3Title"),
      description: t("broker.service3Description"),
    },
  ];

  return (
    <section id="broker" dir={direction} className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-5">
        <div className="bg-[#14243b] rounded-[32px] overflow-hidden text-white">
          <div className="grid lg:grid-cols-2 gap-12 items-center p-8 md:p-14">
            <div>
              <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm mb-6">
                <span className="text-orange-400">●</span>
                {t("broker.badge")}
              </span>

              <h2 className="text-3xl md:text-5xl font-bold leading-relaxed">
                {t("broker.titleFirst")}
                <span className="text-orange-400">
                  {t("broker.titleHighlight")}
                </span>
              </h2>

              <p className="text-slate-300 leading-8 mt-6 max-w-xl">
                {t("broker.description")}
              </p>

              <div className="flex flex-wrap gap-3 mt-8">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-7 py-4 rounded-xl font-semibold transition"
                >
                  <span className="text-xl">☏</span>
                  {t("broker.requestHelp")}
                </a>

                <a
                  href="#stores"
                  className="inline-flex items-center justify-center border border-white/20 hover:bg-white/5 px-7 py-4 rounded-xl font-semibold transition"
                >
                  {t("broker.browseStores")}
                </a>
              </div>

              <p className="text-slate-400 text-sm mt-5">{t("broker.note")}</p>
            </div>

            <div>
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8">
                <div className="flex items-center justify-center gap-5 md:gap-8">
                  <div className="bg-white/10 rounded-2xl w-24 h-24 md:w-28 md:h-28 flex items-center justify-center text-5xl">
                    🇸🇾
                  </div>

                  <div className="text-orange-400 text-3xl font-bold">⇄</div>

                  <div className="bg-white/10 rounded-2xl w-24 h-24 md:w-28 md:h-28 flex items-center justify-center text-5xl">
                    🇹🇷
                  </div>
                </div>

                <div className="text-center mt-7">
                  <h3 className="text-2xl font-bold">
                    {t("broker.communicateInYourLanguage")}
                  </h3>

                  <p className="text-slate-300 text-sm leading-7 mt-3">
                    {t("broker.languageDescription")}
                  </p>
                </div>

                <div className="mt-8 space-y-4">
                  {services.map((service, index) => (
                    <div
                      key={service.title}
                      className="flex items-start gap-4 bg-white/5 border border-white/5 rounded-2xl p-4"
                    >
                      <div className="w-11 h-11 shrink-0 bg-orange-500/15 rounded-xl flex items-center justify-center text-xl">
                        {service.icon}
                      </div>

                      <div>
                        <div className="font-bold">
                          {index + 1}. {service.title}
                        </div>

                        <p className="text-slate-400 text-sm leading-6 mt-1">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
