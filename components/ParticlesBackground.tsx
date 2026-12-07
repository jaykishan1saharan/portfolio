"use client";

import { useEffect, useState } from "react";
import Particles from "@tsparticles/react";
import { initParticlesEngine } from "@tsparticles/react";
import { loadFull } from "tsparticles";

export default function ParticlesBackground() {
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    let active = true;

    initParticlesEngine(async (engine) => {
      await loadFull(engine);
    }).then(() => {
      if (active) {
        setInitialized(true);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  if (!initialized) {
    return null;
  }

  return (
    <Particles
      id="tsparticles"
      options={{
        fullScreen: {
          enable: true,
          zIndex: 0,
        },
        detectRetina: true,
        fpsLimit: 45,
        particles: {
          number: {
            value: 38,
            density: {
              enable: true,
            },
          },
          color: {
            value: "#22d3ee",
          },
          size: {
            value: {
              min: 1,
              max: 2,
            },
          },
          opacity: {
            value: {
              min: 0.08,
              max: 0.22,
            },
          },
          move: {
            enable: true,
            speed: 0.35,
          },
          links: {
            enable: true,
            color: "#22d3ee",
            distance: 150,
            opacity: 0.12,
            width: 1,
          },
        },
        interactivity: {
          detectsOn: "window",
          events: {
            onHover: {
              enable: false,
            },
            onClick: {
              enable: false,
            },
          },
        },
      }}
    />
  );
}