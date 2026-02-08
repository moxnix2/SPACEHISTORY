import React, { useState } from 'react';

const timeline = [
  {
    year: "100 BCE – Ancient Rome",
    text: `Roman scholars inherited Greek astronomical ideas and focused on mapping the heavens for calendars, navigation, and agriculture. Thinkers like Ptolemy (later in Roman Egypt) formalized the geocentric model, placing Earth at the center of the universe. This belief dominated scientific thought for over 1,400 years and shaped how humanity understood its place in the cosmos.`
  },
  {
    year: "1543 – Copernicus",
    text: `Nicolaus Copernicus proposed the heliocentric model, placing the Sun at the center. This revolutionary idea challenged centuries of belief and marked the beginning of modern astronomy. It shifted humanity’s understanding from Earth-centered to Sun-centered, laying the foundation for future discoveries.`
  },
  {
    year: "1609 – Galileo",
    text: `Using one of the first telescopes, Galileo observed Jupiter’s moons, Venus’ phases, and lunar craters. These discoveries provided physical evidence that supported heliocentrism and proved that the heavens were not perfect and unchanging.`
  },
  {
    year: "1687 – Newton",
    text: `Isaac Newton published the laws of motion and universal gravitation. For the first time, the same physical laws explained both earthly motion and planetary orbits, uniting physics and astronomy into a single framework.`
  },
  {
    year: "1915 – Einstein",
    text: `Albert Einstein’s theory of general relativity redefined gravity as the bending of spacetime. This allowed scientists to understand black holes, gravitational lensing, and the large-scale structure of the universe.`
  },
  {
    year: "1957 – Sputnik",
    text: `The Soviet Union launched Sputnik, the first artificial satellite. Humanity officially entered the space age, proving we could leave Earth and orbit it. This sparked the space race and rapid technological development.`
  },
  {
    year: "1969 – Moon Landing",
    text: `Apollo 11 landed humans on the Moon. This milestone demonstrated that interplanetary travel was possible and inspired generations to pursue space exploration.`
  },
  {
    year: "1990 – Hubble Telescope",
    text: `The Hubble Space Telescope allowed humanity to see deep into space with unprecedented clarity, revealing galaxies billions of light years away and refining estimates of the universe’s age.`
  },
  {
    year: "2012 – Mars Rovers",
    text: `Advanced rovers like Curiosity began exploring Mars in detail, searching for signs of past life and studying the planet’s geology to prepare for future human missions.`
  },
  {
    year: "2021 – James Webb Telescope",
    text: `The James Webb Space Telescope began observing the universe in infrared, allowing us to see the earliest galaxies formed after the Big Bang and analyze exoplanet atmospheres.`
  },
  {
    year: "Future – 2050 and Beyond",
    text: `Future space technology will likely include permanent Moon bases, human missions to Mars, asteroid mining, space tourism, and advanced propulsion systems. AI-driven probes may explore distant star systems, and space-based solar power could provide energy to Earth. Our understanding of space will shift from observation to active presence and utilization.`
  }
];

export default function SpaceTimeline() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 to-blue-950 text-white relative overflow-hidden">
      {/* Stars */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 80 }).map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full opacity-80"
            style={{
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 p-10 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-yellow-400 mb-12">
          The Evolution of Our Knowledge of Space
        </h1>

        <div className="space-y-6">
          {timeline.map((item, index) => (
            <div key={index}>
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full text-left bg-blue-800 hover:bg-blue-700 transition p-4 rounded-2xl shadow-lg border border-yellow-500"
              >
                <span className="text-yellow-300 font-semibold text-lg">{item.year}</span>
              </button>

              {activeIndex === index && (
                <div className="mt-2 p-4 bg-blue-700 rounded-xl border border-yellow-400">
                  <p className="leading-relaxed">{item.text}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
