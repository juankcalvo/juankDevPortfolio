"use client";

import { useEffect, useRef, useState } from "react";
import { motionOn } from "@/components/motion";
import type { Content } from "@/lib/content";
import { checkInvoice, scenarioOrder, scenarios, type ScenarioId } from "@/lib/ledger";

const DONE = 4;
const DELAYS = [900, 550, 550, 550];
const money = (n: number) => n.toLocaleString("en-US").replace(/,/g, " ");

export function Demo({ t }: { t: Content["demo"] }) {
  const [scenario, setScenario] = useState<ScenarioId>("clean");
  const [step, setStep] = useState(DONE);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function run(next: ScenarioId) {
    clearTimeout(timer.current);
    setScenario(next);
    if (!motionOn()) return setStep(DONE);
    const advance = (current: number) => {
      setStep(current);
      if (current < DONE) timer.current = setTimeout(() => advance(current + 1), DELAYS[current]);
    };
    advance(0);
  }

  const { invoice, read, book } = scenarios[scenario];
  const { checks, failed } = checkInvoice(invoice, read, book);
  const done = step === DONE;
  const { printed } = invoice;

  return (
    <div className="demo">
      <div className="picks" role="group" aria-label={t.pick}>
        {scenarioOrder.map((id) => (
          <button key={id} type="button" aria-pressed={id === scenario} onClick={() => run(id)}>
            {t.scenarios[id]}
          </button>
        ))}
      </div>
      <div className="desk">
        <div className="copies">
          <div className={`paper${step === 0 ? " scanning" : ""}`}>
            <div className="paper-top">
              <strong>{t.paper.kind}</strong>
              <span>{invoice.number}</span>
            </div>
            <p>{t.paper.supplier}</p>
            <dl>
              <div className="line"><dt>{t.paper.item}</dt><dd>{money(printed.subtotal)}</dd></div>
              <div><dt>{t.paper.subtotal}</dt><dd>{money(printed.subtotal)}</dd></div>
              <div><dt>{t.paper.tax}</dt><dd>{money(printed.tax)}</dd></div>
              <div className="total"><dt>{t.paper.total}</dt><dd>{money(printed.total)}</dd></div>
            </dl>
            {done && <span key={scenario} className={`stamp${failed ? " bad" : ""}`}>{failed ? t.review : t.posted}</span>}
          </div>
        </div>
        <div className="rules">
          <p className="read">
            {t.read} <b className={read.total === printed.total ? "" : "off"}>{step === 0 ? "…" : money(read.total)}</b>
          </p>
          <ol>
            {checks.map(({ id, state }, i) => {
              const shown = step > i ? state : "waiting";
              return (
                <li key={id} data-state={shown}>
                  <i aria-hidden="true" />
                  <span>{t.checks[id]}</span>
                  <em>{t.states[shown]}</em>
                </li>
              );
            })}
          </ol>
          <p className={`verdict${failed ? " bad" : ""}`} data-on={done} aria-live="polite">
            {done && (
              <>
                <strong>{failed ? t.review : t.posted}</strong>
                {failed ? t.why[failed] : t.postedWhy}
              </>
            )}
          </p>
        </div>
      </div>
      <p className="note">{t.note}</p>
    </div>
  );
}
