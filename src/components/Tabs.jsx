import React, { useState } from 'react';
import './Tabs.css';

export default function Tabs({ tabs }) {
  const [active, setActive] = useState(0);

  return (
    <div className="tabs-root">
      <div className="tabs-head">
        {tabs.map((t, i) => (
          <button
            key={t.key || i}
            className={`tab-button ${i === active ? 'active' : ''}`}
            onClick={() => setActive(i)}
          >
            {t.title}
          </button>
        ))}
      </div>

      <div className="tabs-panel">{tabs[active] && tabs[active].panel}</div>
    </div>
  );
}
