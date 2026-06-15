import { useState } from 'react';
import useCallStore from '../../store/callStore';

const TAG_COLORS = {
  'Reactivation':   { bg: '#fff3e0', color: '#e65100' },
  'Lapsed Customer':{ bg: '#fce4ec', color: '#c2185b' },
  'New Customer':   { bg: '#e8f5e9', color: '#2e7d32' },
};

function TagBadge({ tag }) {
  const style = TAG_COLORS[tag] || { bg: '#f0f0f0', color: '#555' };
  return (
    <span className="lead-tag" style={{ background: style.bg, color: style.color }}>
      {tag}
    </span>
  );
}

export default function LeadsPanel() {
  const { leads, filter, setFilter, activeCall, startCall, selectedLeadId } = useCallStore();
  const [expandedId, setExpandedId] = useState(null);

  const pending   = leads.filter(l => l.status === 'pending');
  const completed = leads.filter(l => l.status === 'completed');

  const filtered = filter === 'pending'   ? pending
                 : filter === 'completed' ? completed
                 : leads;

  function handleCall(lead) {
    startCall(lead.phone, lead.name, lead.id);
    setExpandedId(lead.id);
  }

  return (
    <div className="leads-panel">
      {/* Header */}
      <div className="leads-panel-hdr">
        <div className="leads-panel-title">Today's Leads</div>
      </div>

      {/* Filter tabs */}
      <div className="leads-filter-tabs">
        {['all', 'pending', 'completed'].map(t => (
          <button
            key={t}
            className={`leads-filter-tab ${filter === t ? 'active' : ''}`}
            onClick={() => setFilter(t)}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
            <span className="leads-filter-count">
              {t === 'all' ? leads.length : t === 'pending' ? pending.length : completed.length}
            </span>
          </button>
        ))}
      </div>

      {/* Leads list */}
      <div className="leads-list">
        {filtered.map(lead => {
          const isActive = activeCall?.id === lead.id;
          const isExpanded = expandedId === lead.id;
          const isDone = lead.status === 'completed';

          return (
            <div
              key={lead.id}
              className={`lead-card ${isDone ? 'done' : ''} ${isActive ? 'active' : ''}`}
              onClick={() => setExpandedId(isExpanded ? null : lead.id)}
            >
              <div className="lead-card-row">
                <div className="lead-status-dot-wrap">
                  <div className={`lead-status-dot ${isDone ? 'done' : 'pending'}`} />
                </div>
                <div className="lead-card-body">
                  <div className="lead-card-top">
                    <span className="lead-name">{lead.name}</span>
                    <TagBadge tag={lead.tag} />
                  </div>
                  <div className="lead-card-sub">
                    <span className="lead-phone">{lead.phone}</span>
                    {isDone && (
                      <span className="lead-called-meta">
                        Called {lead.calledAt} · {lead.duration}
                      </span>
                    )}
                  </div>
                    </div>
                {!isDone && (
                  <button
                    className={`lead-call-btn ${isActive ? 'active' : ''}`}
                    onClick={e => { e.stopPropagation(); handleCall(lead); }}
                    disabled={!!activeCall && !isActive}
                  >
                    {isActive ? 'On call' : 'Call'}
                  </button>
                )}
              </div>

              {/* Expanded detail for completed calls */}
              {isDone && isExpanded && (
                <div className="lead-detail">
                  {lead.notes ? (
                    <div className="lead-detail-section">
                      <div className="lead-detail-label">Call Notes</div>
                      <div className="lead-detail-notes">{lead.notes}</div>
                    </div>
                  ) : (
                    <div className="lead-detail-section">
                      <div className="lead-detail-label">Call Notes</div>
                      <div className="lead-detail-empty">No notes added</div>
                    </div>
                  )}
                  <div className="lead-detail-section">
                    <div className="lead-detail-label">Call Recording</div>
                    <button className="lead-recording-btn">
                      <span className="lead-recording-icon">&#9654;</span>
                      Play recording · {lead.duration}
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="leads-empty">No {filter} leads</div>
        )}
      </div>
    </div>
  );
}
