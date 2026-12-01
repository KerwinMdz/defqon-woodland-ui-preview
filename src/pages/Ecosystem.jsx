/**@author Dejuan
 * @file Ecosystem.jsx
 * @description Component displaying ecosystem information through images, text,
 * and text-to-speech, recreated in the "Rooted" woodland theme and localized
 * via LanguageContext.
 *
 * Jira: SCRUM-8 | SRS: [ID 101], [ID 201], [ID 410]
 */

import { useState } from "react";
import { IoPaw } from "react-icons/io5";
import { PiPlantFill } from "react-icons/pi";
import { TbMushroomFilled, TbTrees } from "react-icons/tb";
import { FaVolumeUp, FaPause } from "react-icons/fa";
import { usePageText } from "../context/LanguageContext";

import deer from "../assets/deer.jpg";
import fern from "../assets/fern.png";
import lake from "../assets/lake.jpg";
import heron from "../assets/heron.jpg";
import coyote from "../assets/coyote.jpg";

const Ecosystem = () => {
  const { pageText, commonText, speechLang } = usePageText("ecosystem");
  const [speakingText, setSpeakingText] = useState("");

  const handleSpeakText = (text) => {
    if (!window.speechSynthesis || !text) return;
    if (speakingText === text) {
      window.speechSynthesis.pause();
      window.speechSynthesis.cancel();
      setSpeakingText("");
    } else {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = speechLang || "en-CA";
      utterance.onend = () => {
        setSpeakingText("");
      };
      window.speechSynthesis.speak(utterance);
      setSpeakingText(text);
    }
  };

  const features = pageText.features || [];
  const pillars = pageText.pillars || [];
  const pillarIcons = {
    flora: <PiPlantFill className="text-emerald-700 dark:text-emerald-400 text-4xl" />,
    fauna: <IoPaw className="text-amber-600 dark:text-amber-400 text-4xl" />,
    fungi: <TbMushroomFilled className="text-stone-500 dark:text-stone-300 text-4xl" />,
  };

  const speciesCards = [
    {
      id: "heron",
      img: heron,
      title: pageText.heronTitle || "Great Blue Heron",
      text: pageText.heronText,
    },
    {
      id: "deer",
      img: deer,
      title: pageText.deerTitle || "White-Tailed Deer",
      text: pageText.deerText,
    },
    {
      id: "coyote",
      img: coyote,
      title: pageText.coyoteTitle || "Eastern Coyote",
      text: pageText.coyoteText,
    },
  ];

  return (
    <div
      className="min-h-screen bg-[#f4f6f4] text-neutral-900 dark:bg-[#0d0f0e] dark:text-neutral-100"
      data-cy="ecosystem-page"
    >
      {/* Misty Hero Header */}
      <section
        className="relative w-full bg-cover bg-center -mt-20 pt-28 pb-16 px-6"
        style={{ backgroundImage: `url(${fern})` }}
      >
        <div
          className="absolute inset-0 pointer-events-none hidden dark:block"
          style={{
            background:
              "linear-gradient(180deg, rgba(244,246,244,0.92) 0%, rgba(244,246,244,0.75) 55%, rgba(10,12,11,1) 100%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none dark:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(244,246,244,0.92) 0%, rgba(244,246,244,0.75) 55%, rgba(238,241,238,1) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <p className="text-[11px] uppercase tracking-[0.22em] text-neutral-700 mb-2">
            {pageText.badge || "BIODIVERSITÉ & HABITATS"}
          </p>
          <div className="inline-flex items-center justify-center gap-3">
            <TbTrees className="text-emerald-900 text-4xl sm:text-5xl" />
            <h1 className="text-4xl sm:text-6xl font-normal tracking-tight text-neutral-950">
              {pageText.title || "Ecosystem"}
            </h1>
            <button
              type="button"
              onClick={() => handleSpeakText(pageText.intro)}
              className="p-2.5 rounded-full bg-black/10 hover:bg-black/20 text-neutral-900 transition"
              aria-label={commonText.tts?.readOutLoud || "Read out loud"}
            >
              {speakingText === pageText.intro ? (
                <FaPause className="text-base" />
              ) : (
                <FaVolumeUp className="text-base" />
              )}
            </button>
          </div>
          <p className="mt-4 text-sm sm:text-lg text-neutral-800 max-w-3xl mx-auto leading-relaxed">
            {pageText.intro}
          </p>
        </div>
      </section>

      {/* Dark Rooted Section: Lake Showcase + Interactive Species Cards */}
      <section className="bg-[#eef1ee] text-neutral-950 dark:bg-[#0a0c0b] dark:text-white py-16 sm:py-20 px-6">
        <div className="mx-auto max-w-6xl space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <img
                src={lake}
                alt="Lake"
                className="w-full h-72 sm:h-96 object-cover rounded-2xl border border-black/10 dark:border-white/10 shadow-xl"
              />
            </div>
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-600 dark:text-neutral-400">
                {pageText.badge || "BIODIVERSITY & HABITATS"}
              </p>
              <h2 className="text-2xl sm:text-3xl font-normal leading-snug text-neutral-950 dark:text-white">
                {pageText.keyFeaturesHeading || "Key features of our ecosystem:"}
              </h2>
              <ul className="space-y-4 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {features.map((feat, idx) => (
                  <li
                    key={idx}
                    className="p-4 rounded-xl bg-white dark:bg-[#151816] border border-black/10 dark:border-white/10"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <strong className="text-neutral-950 dark:text-white font-medium">
                          {feat.label}
                        </strong>{" "}
                        <span>{feat.text}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleSpeakText(`${feat.label} ${feat.text}`)
                        }
                        className="p-2 rounded-full bg-black/[0.04] hover:bg-black/10 text-neutral-700 dark:bg-white/5 dark:hover:bg-white/15 dark:text-neutral-300 shrink-0"
                        aria-label={
                          commonText.tts?.readOutLoud || "Read out loud"
                        }
                      >
                        {speakingText === `${feat.label} ${feat.text}` ? (
                          <FaPause className="text-xs" />
                        ) : (
                          <FaVolumeUp className="text-xs" />
                        )}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 3 Flip / Interactive Wildlife Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            {speciesCards.map((sp) => (
              <div
                key={sp.id}
                className="group relative h-80 rounded-2xl overflow-hidden border border-black/15 dark:border-white/15 shadow-lg flex flex-col justify-between p-5"
              >
                <img
                  src={sp.img}
                  alt={sp.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

                <div className="relative z-10 flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleSpeakText(sp.text)}
                    className="p-2.5 rounded-full bg-white/90 text-black hover:bg-white shadow transition"
                    aria-label={commonText.tts?.readOutLoud || "Read out loud"}
                  >
                    {speakingText === sp.text ? (
                      <FaPause className="text-xs" />
                    ) : (
                      <FaVolumeUp className="text-xs" />
                    )}
                  </button>
                </div>

                <div className="relative z-10">
                  <h3 className="text-xl font-medium text-white mb-1.5">
                    {sp.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed">
                    {sp.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flora, Fauna, and Fungi Section (Rooted Cards) */}
      <section className="py-16 px-6 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => (
            <div
              key={pillar.id || idx}
              className="bg-white text-neutral-950 dark:bg-[#151816] dark:text-white p-8 rounded-2xl border border-black/10 dark:border-white/10 shadow-md flex flex-col justify-between min-h-[240px]"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  {pillarIcons[pillar.id] || (
                    <PiPlantFill className="text-emerald-700 dark:text-emerald-400 text-4xl" />
                  )}
                  <button
                    type="button"
                    onClick={() => handleSpeakText(pillar.text)}
                    className="p-2 rounded-full bg-black/5 hover:bg-black/10 text-neutral-950 dark:bg-white/10 dark:hover:bg-white/20 dark:text-white transition"
                    aria-label={commonText.tts?.readOutLoud || "Read out loud"}
                  >
                    {speakingText === pillar.text ? (
                      <FaPause className="text-xs" />
                    ) : (
                      <FaVolumeUp className="text-xs" />
                    )}
                  </button>
                </div>
                <h3 className="text-2xl font-normal text-neutral-950 dark:text-white mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {pillar.text}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-1.5" aria-hidden="true">
                <span
                  className={`w-1.5 h-1.5 ${
                    idx === 0 ? "bg-neutral-900 dark:bg-white" : "bg-black/20 dark:bg-white/30"
                  }`}
                />
                <span
                  className={`w-1.5 h-1.5 ${
                    idx === 1 ? "bg-neutral-900 dark:bg-white" : "bg-black/20 dark:bg-white/30"
                  }`}
                />
                <span
                  className={`w-1.5 h-1.5 ${
                    idx === 2 ? "bg-neutral-900 dark:bg-white" : "bg-black/20 dark:bg-white/30"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Ecosystem;
