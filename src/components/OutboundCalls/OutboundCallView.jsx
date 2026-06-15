import CallPanel from './CallPanel';
import LeadsPanel from './LeadsPanel';

export default function OutboundCallView() {
  return (
    <div className="outbound-view">
      <CallPanel />
      <LeadsPanel />
    </div>
  );
}
