import { useState } from 'react';
import { X } from 'lucide-react';
import './NewAppointmentModal.css';

export default function NewAppointmentModal({ isOpen, onClose, onSave }) {
  const [name, setName] = useState('');
  const [service, setService] = useState('Volume Brasileiro');
  const [value, setValue] = useState('');
  
  // Format current date + time for default input value
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const defaultDateTime = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const [dateStr, setDateStr] = useState(defaultDateTime);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !value || !dateStr) return;
    
    const selectedDate = new Date(dateStr);
    
    // Formatting display time/date
    const today = new Date();
    const isToday = selectedDate.getDate() === today.getDate() && selectedDate.getMonth() === today.getMonth() && selectedDate.getFullYear() === today.getFullYear();
    const isYesterday = new Date(today).setDate(today.getDate() - 1) === selectedDate.setHours(0,0,0,0) ? true : false;
    selectedDate.setTime(new Date(dateStr).getTime()); // Restore time
    
    let timeText = '';
    if (isToday) {
      timeText = `Hoje, ${pad(selectedDate.getHours())}:${pad(selectedDate.getMinutes())}`;
    } else {
      timeText = `${pad(selectedDate.getDate())}/${pad(selectedDate.getMonth()+1)} ${pad(selectedDate.getHours())}:${pad(selectedDate.getMinutes())}`;
    }

    onSave({
      id: Date.now().toString(),
      name,
      service,
      value: Number(value),
      time: timeText,
      date: selectedDate.toISOString()
    });
    
    setName('');
    setValue('');
    setService('Volume Brasileiro');
    setDateStr(defaultDateTime);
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

          <div className="form-group">
            <label>Data e Horário</label>
            <input 
              type="datetime-local" 
              value={dateStr} 
              onChange={(e) => setDateStr(e.target.value)} 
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
