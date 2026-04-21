import { useState } from 'react';
import { X } from 'lucide-react';
import './NewAppointmentModal.css';

export default function NewAppointmentModal({ isOpen, onClose, onSave }) {
  const [name, setName] = useState('');
  const [service, setService] = useState('Volume Brasileiro');
  const [value, setValue] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !value) return;
    
    onSave({
      id: Date.now(),
      name,
      service,
      value: Number(value),
      time: 'Hoje, ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      date: new Date().toISOString()
    });
    
    setName('');
    setValue('');
    setService('Volume Brasileiro');
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content animate-fade-in delay-1">
        <div className="modal-header">
          <h3 className="text-title">Novo Atendimento</h3>
          <button type="button" onClick={onClose} className="btn-close">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>Nome da Cliente</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="Ex: Ana Paula"
              required 
            />
          </div>
          
          <div className="form-group">
            <label>Serviço Realizado</label>
            <select value={service} onChange={(e) => setService(e.target.value)}>
              <option>Volume Brasileiro</option>
              <option>Clássico</option>
              <option>Manutenção</option>
              <option>Mega Volume</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Valor Cobrado (R$)</label>
            <input 
              type="number" 
              value={value} 
              onChange={(e) => setValue(e.target.value)} 
              placeholder="Ex: 150"
              min="0"
              required 
            />
          </div>
          
          <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
            Salvar Atendimento
          </button>
        </form>
      </div>
    </div>
  );
}
