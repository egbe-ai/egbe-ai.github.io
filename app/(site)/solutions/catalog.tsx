"use client";

import { useState, useEffect, type ReactNode } from "react";
import { goals, solutions, solutionPath } from "../../../lib/solutions";
import styles from "./solutions.module.css";

export function Catalog({ children }: { children: ReactNode[] }) {
  const [goal, setGoal] = useState("all");

  useEffect(() => {
    function followLink() {
      const id = location.hash.slice(1);
      const item = solutions.find(item => item.id === id);
      if (!item) return;
      setGoal("all");
      requestAnimationFrame(() => {
        const card = document.getElementById(id);
        if (!card) return;
        card.focus({ preventScroll: true });
        card.scrollIntoView({ block: "start" });
      });
    }
    followLink();
    window.addEventListener("hashchange", followLink);
    return () => window.removeEventListener("hashchange", followLink);
  }, []);

  function filter(key: string) {
    if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
    setGoal(key);
  }

  return (
    <>
      <div className={styles.filters} role="group" aria-label="Filter solutions by goal">
        {Object.entries({ all: "All solutions", ...goals }).map(([key, label]) => (
          <button type="button" key={key} aria-pressed={key === goal} onClick={() => filter(key)}>{label}</button>
        ))}
      </div>
      <div className={styles.grid}>
        {solutions.map((solution, index) => (
          <a key={solution.id} id={solution.id} className={styles.card} href={solutionPath(solution)}
            hidden={goal !== "all" && goal !== solution.goal}>
            {children[index]}
            <span className={styles.cardText}>
              <span className={styles.category}>{goals[solution.goal]}</span>
              <span className={styles.title}>{solution.title}</span>
              <span className={styles.description}>{solution.hint} <span aria-hidden="true">→</span></span>
            </span>
          </a>
        ))}
      </div>
    </>
  );
}
