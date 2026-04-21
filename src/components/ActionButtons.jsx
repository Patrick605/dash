import { Plus, UserPlus } from 'lucide-react';
import './ActionButtons.css';

export default function ActionButtons({ onNewAppointment }) {
  return (
    <div className="action-buttons-container glass-panel animate-fade-in delay-3">
      <button className="btn btn-primary" onClick={onNewAppointment}>
        <Plus size={20} strokeWidth={2.5} />
        <span>Novo atendimento</span>
      </button>
      
      <button className="btn btn-secondary">
        <UserPlus size={20} strokeWidth={2.5} />
        <span>Novo cliente</span>
      </button>
    </div>
  );
}
