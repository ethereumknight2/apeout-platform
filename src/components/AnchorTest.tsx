import React from 'react';
import { useAppContext } from '../context/AppContext';

export const AnchorTest: React.FC = () => {
  const { state } = useAppContext();

  React.useEffect(() => {
    console.log('🔧 Anchor Integration Status:', {
      anchorReady: state.anchorReady,
      anchorPrograms: !!state.anchorPrograms,
      programsAvailable: state.anchorPrograms ? Object.keys(state.anchorPrograms).length : 0
    });
  }, [state]);

  return (
    <div style={{
      padding: '15px',
      margin: '10px',
      backgroundColor: '#e3f2fd',
      border: '1px solid #2196F3',
      borderRadius: '4px'
    }}>
      <h3>🔧 Anchor Integration Test</h3>
      <p><strong>Anchor Ready:</strong> {state.anchorReady ? '✅ Yes' : '❌ No'}</p>
      <p><strong>Programs Available:</strong> {state.anchorPrograms ? `✅ ${Object.keys(state.anchorPrograms).length}` : '❌ 0'}</p>
      <p><strong>APEOUT Balance:</strong> {state.apeoutBalance.toFixed(2)}</p>
    </div>
  );
};