"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "../home.module.css";

const scenes = [
  {
    src: "/images/hero.jpg",
    alt: "A man stands beside a guitar case in a doorway overlooking the rain.",
  },
  {
    src: "/images/world.jpg",
    alt: "Red crossing signals reflect in the wet road into Vallen.",
  },
  {
    src: "/images/contact-porch.jpg",
    alt: "A porch light illuminates the steps of a house at dusk.",
  },
];

export default function VallenGallery() {
  const [current, setCurrent] = useState(0);
  const count = scenes.length;
  function move(step: number) {
    setCurrent((index) => (index + step + count) % count);
  }

  return (
    <div role="group" aria-label="Scenes from Vallen">
      <div className={styles.scenes} aria-hidden="true">
        {scenes.map(({ src }, index) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            sizes="(max-width: 760px) 100vw, 70vw"
            preload={index === 0}
            className={current === index ? styles.active : undefined}
          />
        ))}
      </div>
      <div className={styles.controls}>
        <span role="status" className="visually-hidden">
          Scene {current + 1} of {count}. {scenes[current].alt}
        </span>
        <span className={styles.counter} aria-hidden="true">
          {String(current + 1).padStart(2, "0")}
          <span />
          {String(count).padStart(2, "0")}
        </span>
        {([-1, 1] as const).map((step) => (
          <button
            key={step}
            type="button"
            aria-label={step < 0 ? "Previous scene" : "Next scene"}
            onClick={() => move(step)}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
              <path
                d="M3 11h16m-6-6 6 6-6 6"
                stroke="currentColor"
                strokeWidth="1.4"
                fill="none"
              />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
