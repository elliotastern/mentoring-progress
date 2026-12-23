import { useEffect, useRef, useState } from "react";
import { BONUS_FREELANCE, GIG_IDEAS, bonus_freelance_stats } from "../data/bonusFreelance.js";
import { ROLE_TRACKS, selected_role_tracks } from "../lib/roleFit.js";
import { FoldSection } from "./FoldSection.jsx";

const step_done = (step, ticks) => step.items.every((item) => ticks[item.id]);

function BonusList({ items, ticks, on_toggle, doc_url }) {
  return (
    <ul className="check-list">
      {items.map((item) => (
        <li key={item.id} data-bonus-id={item.id}>
          <label>
            <input
              type="checkbox"
              checked={Boolean(ticks[item.id])}
              onChange={(e) => on_toggle(item.id, e.target.checked)}
            />
            <span className="check-copy">
              <span>{item.label}</span>
              <a
                className="doc-link"
                href={doc_url(item.doc.href)}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                {item.doc.label}
              </a>
            </span>
          </label>
        </li>
      ))}
    </ul>
  );
}

/** Optional module. Reads and writes progress.bonus_freelance and bonus_freelance_notes only. */
export function BonusFreelance({ progress, on_change, doc_url }) {
  const [cheer, set_cheer] = useState(null);
  const ticks = progress.bonus_freelance || {};
  const notes = progress.bonus_freelance_notes || {};
  const text_on_focus = useRef("");
  const { done, total } = bonus_freelance_stats(ticks);
  const all_done = done === total;
  const tracks = selected_role_tracks(progress.answers || {}).filter((id) => GIG_IDEAS[id]);

  useEffect(() => {
    if (!cheer) return undefined;
    const timer = setTimeout(() => set_cheer(null), 5000);
    return () => clearTimeout(timer);
  }, [cheer]);

  function toggle(id, val) {
    const next = { ...ticks, [id]: val };
    on_change({ bonus_freelance: next });
    if (!val) {
      set_cheer(null);
      return;
    }
    const step = BONUS_FREELANCE.steps.find((s) => s.items.some((i) => i.id === id));
    if (!step || !step_done(step, next)) return;
    const stats = bonus_freelance_stats(next);
    set_cheer(
      stats.done === stats.total
        ? { title: "Bonus Module complete! 🏆", line: "You built a freelance business. Tell your mentor!" }
        : { title: `${step.title.replace(/^Step \d+: /, "")}: done! 🎉`, line: step.cheer },
    );
  }

  /** Finishing a write-in ticks its step; it never unticks one. */
  function finish_note(id, text) {
    if (text.trim() && text !== text_on_focus.current && !ticks[id]) toggle(id, true);
  }

  function new_client() {
    const next = { ...ticks };
    for (const item of BONUS_FREELANCE.client_items) next[item.id] = false;
    on_change({ bonus_freelance: next });
  }

  return (
    <section className="bonus-module" data-testid="bonus-module">
      <FoldSection
        id={BONUS_FREELANCE.id}
        title={BONUS_FREELANCE.title}
        badge={<span className={`badge ${all_done ? "ok" : ""}`}>{all_done ? "Done" : "Optional"}</span>}
        defaultOpen={false}
        className="stage-card fold-card bonus-card"
        testId="bonus-freelance"
      >
        <p className="hint">{BONUS_FREELANCE.blurb}</p>
        <p className="bonus-guides">
          {BONUS_FREELANCE.guides.map((g) => (
            <a key={g.href} className="doc-link" href={doc_url(g.href)} target="_blank" rel="noreferrer">
              {g.label}
            </a>
          ))}
        </p>
        <div className="bonus-notes" data-testid="bonus-notes">
          <h3>{BONUS_FREELANCE.notes_title}</h3>
          {BONUS_FREELANCE.notes.map((note) => (
            <label key={note.id} className="answer-field">
              <span>{note.label}</span>
              <textarea
                rows={2}
                data-note={note.id}
                value={notes[note.id] || ""}
                placeholder={note.placeholder}
                onFocus={(e) => {
                  text_on_focus.current = e.target.value;
                }}
                onChange={(e) =>
                  on_change({ bonus_freelance_notes: { ...notes, [note.id]: e.target.value } })
                }
                onBlur={(e) => finish_note(note.id, e.target.value)}
              />
            </label>
          ))}
        </div>
        <div className="bonus-count">
          <span data-testid="bonus-count">
            {done} of {total} done
          </span>
          <span className="fold-score-track" aria-hidden="true">
            <span className="fold-score-fill" style={{ width: `${(100 * done) / total}%` }} />
          </span>
        </div>

        {tracks.length ? (
          <div className="bonus-gigs" data-testid="bonus-gigs">
            <strong>Gig ideas for you</strong>
            <ul>
              {tracks.map((id) => (
                <li key={id}>
                  {ROLE_TRACKS.find((t) => t.id === id)?.label}: {GIG_IDEAS[id].join(" · ")}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {BONUS_FREELANCE.steps.map((step) => (
          <div key={step.id} className="bonus-step" data-testid={`bonus-step-${step.id}`}>
            <h3>
              {step.title}
              {step_done(step, ticks) ? <span className="badge ok">Done</span> : null}
            </h3>
            <BonusList items={step.items} ticks={ticks} on_toggle={toggle} doc_url={doc_url} />
          </div>
        ))}

        <div className="bonus-step bonus-client" data-testid="bonus-client">
          <h3>{BONUS_FREELANCE.client_title}</h3>
          <p className="hint">Use this list again for each new client.</p>
          <BonusList items={BONUS_FREELANCE.client_items} ticks={ticks} on_toggle={toggle} doc_url={doc_url} />
          <button type="button" className="ghost" onClick={new_client}>
            Start a new client
          </button>
        </div>
      </FoldSection>
      <div className="bonus-cheer-slot" role="status">
        {cheer ? (
          <div className="bonus-cheer" data-testid="bonus-cheer">
            <strong>{cheer.title}</strong>
            <span>{cheer.line}</span>
          </div>
        ) : null}
      </div>
    </section>
  );
}
