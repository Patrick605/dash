import { useState, useEffect } from 'react';
import { DollarSign, Sparkles, Users } from 'lucide-react';
import Header from './components/Header';
import StatCard from './components/StatCard';
import RevenueChart from './components/RevenueChart';
import RecentAppointments from './components/RecentAppointments';
import ActionButtons from './components/ActionButtons';
import NewAppointmentModal from './components/NewAppointmentModal';
import './App.css';

const LOCAL_STORAGE_KEY = '@LashDash:appointments';

// Initial dummy data to show something if it's the first time
const initialData = [
  { id: 1, name: 'Ana Paula', service: 'Volume Brasileiro', value: 150, time: 'Hoje, 14:00', date: new Date(Date.now() - 3600000).toISOString() },
  { id: 2, name: 'Juliana Costa', service: 'Manutenção', value: 80, time: 'Hoje, 10:30', date: new Date(Date.now() - 7200000).toISOString() },
  { id: 3, name: 'Mariana Silva', service: 'Clássico', value: 120, time: 'Ontem, 16:00', date: new Date(Date.now() - 86400000).toISOString() },
];

function App() {
  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialData;
  });
  
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(appointments));
  }, [appointments]);

  const handleAddAppointment = (newApt) => {
    setAppointments(prev => [newApt, ...prev]);
    setToastMsg('Atendimento salvo com sucesso!');
    setTimeout(() => setToastMsg(''), 3000);
  };

  const handleDeleteAppointment = (id) => {
    if (window.confirm("Deseja excluir este atendimento?")) {
      setAppointments(prev => prev.filter(apt => apt.id !== id));
      setToastMsg('Atendimento excluído!');
      setTimeout(() => setToastMsg(''), 3000);
    }
  };

  // Calculations
  const totalRevenue = appointments.reduce((sum, apt) => sum + Number(apt.value), 0);
  const totalClients = appointments.length;
  const avgTicket = totalClients > 0 ? Math.round(totalRevenue / totalClients) : 0;

  return (
    <div className="app-container">
      {toastMsg && (
        <div className="toast-message animate-fade-in">
          {toastMsg}
        </div>
      )}
      
      <Header />
      
      <main className="main-content">
        <section className="section">
          <h2 className="text-section">Resumo do Mês</h2>
          <div className="stats-grid">
            <StatCard 
              title="Faturamento total" 
              value={`R$ ${totalRevenue.toLocaleString('pt-BR')}`} 
              icon={<DollarSign size={16} strokeWidth={2.5} />}
              featured={true}
              delay={0}
            />
            <StatCard 
              title="Clientes" 
              value={totalClients} 
              subtitle="atendidas este mês"
              icon={<Users size={16} strokeWidth={2.5} />}
              delay={1}
            />
            <StatCard 
              title="Ticket médio" 
              value={`R$ ${avgTicket.toLocaleString('pt-BR')}`} 
              subtitle="por atendimento"
              icon={<Sparkles size={16} strokeWidth={2.5} />}
              delay={1}
            />
          </div>
        </section>

        <section className="section">
          <RevenueChart appointments={appointments} />
        </section>

        <section className="section">
          <h2 className="text-section">Atendimentos recentes</h2>
          <RecentAppointments appointments={appointments} onDeleteAppointment={handleDeleteAppointment} />
        </section>
      </main>

      <ActionButtons onNewAppointment={() => setIsModalOpen(true)} />
      
      <NewAppointmentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleAddAppointment}
      />
    </div>
  );
}

export default App;
