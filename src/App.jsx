import { useEffect } from 'react';
import Header from './components/Header/Header';
import CTOQueueView from './components/CTOQueue/CTOQueueView';
import CTOCreateFlow from './components/CTOCreate/CTOCreateFlow';
import OutboundCallView from './components/OutboundCalls/OutboundCallView';
import CancelModal from './components/shared/CancelModal';
import ManualDeliveryModal from './components/shared/ManualDeliveryModal';
import HandoverModal from './components/shared/HandoverModal';
import Toast from './components/shared/Toast';
import useCreateFlowStore from './store/createFlowStore';
import useNavStore from './store/navStore';

export default function App() {
  const open = useCreateFlowStore(s => s.open);
  const view = useNavStore(s => s.view);

  useEffect(() => {
    open();
  }, []);

  return (
    <>
      <Header />
      <div className="layout">
        {view === 'cto'   && <CTOQueueView />}
        {view === 'calls' && <OutboundCallView />}
      </div>
      <CTOCreateFlow />
      <CancelModal />
      <ManualDeliveryModal />
      <HandoverModal />
      <Toast />
    </>
  );
}
