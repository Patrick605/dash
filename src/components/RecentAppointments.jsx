import { Trash2 } from 'lucide-react';
import './RecentAppointments.css';

const getInitials = (name) => {
  if (!name) return 'LD';
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
};

export default function RecentAppointments({ appointments = [], onDeleteAppointment }) {
  if (appointments.length === 0) {
    return (
      <div className="appointments-list animate-fade-in delay-3" style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--text-soft)', fontSize: '0.875rem' }}>
        Nenhum atendimento registrado ainda.
      </div>
    );
  }

  // Show only 5 most recent
  const recent = appointments.slice(0, 5);

  return (
    <div className="appointments-list animate-fade-in delay-3">
      {recent.map((apt) => (
        <div key={apt.id} className="appointment-card">
          <div className="client-avatar">
            {getInitials(apt.name)}
          </div>
          <div className="appointment-info">
            <div className="client-name">{apt.name}</div>
            <div className="service-tag">{apt.service}</div>
          </div>
          <div className="appointment-meta">
            <div className="appointment-value">R$ {Number(apt.value).toLocaleString('pt-BR')}</div>
            <div className="appointment-time" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '4px' }}>
              {apt.time}
              <button 
                onClick={() => onDeleteAppointment && onDeleteAppointment(apt.id)}
                className="btn-delete"
                title="Excluir"
              >
                <Trash2 size={12} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
