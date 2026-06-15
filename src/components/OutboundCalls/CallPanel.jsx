import { useState } from 'react';
import useCallStore from '../../store/callStore';

function formatElapsed(secs) {
  const m = Math.floor(secs / 60);
  const s = String(secs % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export default function CallPanel() {
  const {
    customPhone, customName,
    setCustomPhone, setCustomName,
    activeCall, startCall, endCall,
  } = useCallStore();

  const [endNotes, setEndNotes] = useState('');

  const canCall = customPhone.length === 10;

  function handleStartCustom() {
    if (!canCall) return;
    startCall(
      '+91 ' + customPhone.slice(0, 5) + ' ' + customPhone.slice(5),
      customName || 'Unknown',
      null
    );
    setEndNotes('');
  }

  function handleEnd() {
    endCall(endNotes);
    setEndNotes('');
  }

  return (
    <div className="call-panel">
      <div className="call-panel-title">Call Customer</div>

      {!activeCall ? (
        <div className="call-custom-form">
          <div className="call-field">
            <label className="call-field-label">Phone Number</label>
            <div className="call-phone-row">
              <span className="call-prefix">+91</span>
              <input
                className="call-phone-input"
                type="tel"
                maxLength={10}
                placeholder="Enter number"
                value={customPhone}
                onChange={e => setCustomPhone(e.target.value)}
              />
            </div>
          </div>
          <div className="call-field">
            <label className="call-field-label">Customer Name (optional)</label>
            <input
              className="call-text-input"
              placeholder="e.g. Rohan Verma"
              value={customName}
              onChange={e => setCustomName(e.target.value)}
            />
          </div>
          <button
            className="call-now-btn"
            disabled={!canCall}
            onClick={handleStartCustom}
          >
            Call Now
          </button>
        </div>
      ) : (
        <div className="call-active">
          <div className="call-active-avatar">
            {activeCall.name.charAt(0).toUpperCase()}
          </div>
          <div className="call-active-name">{activeCall.name}</div>
          <div className="call-active-phone">{activeCall.phone}</div>
          <div className="call-field" style={{ width: '100%', marginTop: 16 }}>
            <label className="call-field-label">Call notes</label>
            <textarea
              className="call-notes-input"
              placeholder="What was discussed..."
              rows={3}
              value={endNotes}
              onChange={e => setEndNotes(e.target.value)}
            />
          </div>
          <button className="call-end-btn" onClick={handleEnd}>
            End Call
          </button>
        </div>
      )}
    </div>
  );
}
