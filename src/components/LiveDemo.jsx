import { useEffect, useRef, useState } from 'react';

/**
 * A tappable miniature of the kind of system Tech Yantra ships — here a
 * school ERP, because that is real work in the portfolio, not a stock
 * dashboard. Visitors can switch modules, mark attendance, collect a fee
 * and send a notice; every action updates the numbers on screen.
 *
 * All data is sample data and labelled as such. Nothing leaves the page.
 * Motion is transform/opacity only and the panel is fully usable with
 * reduced motion (state changes still happen, they just don't animate).
 */

const TABS = [
  { id: 'admission', label: 'Admission' },
  { id: 'fees', label: 'Fees' },
  { id: 'attendance', label: 'Attendance' },
  { id: 'notice', label: 'Notice' },
];

const STUDENTS = [
  { name: 'Aarav Sharma', cls: 'Class 5-A' },
  { name: 'Meera Das', cls: 'Class 5-A' },
  { name: 'Ishaan Roy', cls: 'Class 5-A' },
  { name: 'Sara Khan', cls: 'Class 5-A' },
];

export default function LiveDemo() {
  const [tab, setTab] = useState('admission');
  const [present, setPresent] = useState([true, true, false, true]);
  const [collected, setCollected] = useState(184);
  const [applications, setApplications] = useState(47);
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);

  const showToast = msg => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2600);
    if (navigator.vibrate) navigator.vibrate(12);
  };
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const presentCount = present.filter(Boolean).length;
  const feePct = Math.round((collected / 240) * 100);

  return (
    <div className="demo" data-reveal="up">
      <div className="demo-bar">
        <span className="demo-dot" aria-hidden="true" />
        <span className="demo-title">School ERP — live demo</span>
        <span className="demo-sample">sample data, tap around</span>
      </div>

      <div className="demo-tabs" role="tablist" aria-label="Demo modules">
        {TABS.map(t => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`demo-tab${tab === t.id ? ' on' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="demo-body" key={tab}>
        {tab === 'admission' && (
          <div className="demo-pane">
            <div className="demo-stat">
              <b>{applications}</b>
              <span>applications this session</span>
            </div>
            <p className="demo-copy">
              A parent fills the form on their phone. The confirmation, with an
              application number, lands on WhatsApp before they put the phone down.
            </p>
            <button
              type="button"
              className="demo-action"
              onClick={() => {
                setApplications(a => a + 1);
                showToast(`Application TY-${1000 + applications + 1} received — WhatsApp confirmation sent`);
              }}
            >
              Simulate a new admission
            </button>
          </div>
        )}

        {tab === 'fees' && (
          <div className="demo-pane">
            <div className="demo-stat">
              <b>{collected}<small>/240</small></b>
              <span>fee receipts collected</span>
            </div>
            <div className="demo-meter" aria-hidden="true">
              <span style={{ width: `${feePct}%` }} />
            </div>
            <p className="demo-copy">
              Reminders go out on their own with a UPI link. When a parent pays,
              the receipt sends itself. The office stops chasing.
            </p>
            <button
              type="button"
              className="demo-action"
              onClick={() => {
                if (collected >= 240) { showToast('All 240 receipts collected'); return; }
                setCollected(c => Math.min(c + 8, 240));
                showToast('8 payments received — receipts sent on WhatsApp');
              }}
            >
              Simulate fee payments
            </button>
          </div>
        )}

        {tab === 'attendance' && (
          <div className="demo-pane">
            <div className="demo-stat">
              <b>{presentCount}<small>/4</small></b>
              <span>present in Class 5-A today</span>
            </div>
            <ul className="demo-rows">
              {STUDENTS.map((s, i) => (
                <li key={s.name}>
                  <span className="demo-name">{s.name}<small>{s.cls}</small></span>
                  <button
                    type="button"
                    className={`demo-toggle${present[i] ? ' present' : ' absent'}`}
                    aria-pressed={present[i]}
                    onClick={() => {
                      const next = [...present];
                      next[i] = !next[i];
                      setPresent(next);
                      if (!next[i]) showToast(`${s.name.split(' ')[0]} marked absent — parent notified`);
                    }}
                  >
                    {present[i] ? 'Present' : 'Absent'}
                  </button>
                </li>
              ))}
            </ul>
            <p className="demo-copy">Tap a name. An absence messages the parent before 10 AM — no register, no phone tree.</p>
          </div>
        )}

        {tab === 'notice' && (
          <div className="demo-pane">
            <div className="demo-notice">
              <span className="demo-notice-tag">NOTICE</span>
              <p>Kal school band rahega. Classes resume Monday, normal timings.</p>
              <small>— School office</small>
            </div>
            <button
              type="button"
              className="demo-action"
              onClick={() => showToast('Notice sent to 838 parents on WhatsApp')}
            >
              Send to all parents
            </button>
            <p className="demo-copy">One click, every class group. No printed slips lost in school bags.</p>
          </div>
        )}
      </div>

      <div className={`demo-toast${toast ? ' show' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </div>
  );
}
