import { Plus } from 'lucide-react';
import './ActionButtons.css';

export default function ActionButtons({ onNewAppointment }) {
  return (
    <div className="action-buttons-container glass-panel animate-fade-in delay-3">
      <button className="btn btn-primary" onClick={onNewAppointment}>
        <Plus size={20} strokeWidth={2.5} />
        <span>Novo atendimento</span>
      </button>
    </div>
  );
}
