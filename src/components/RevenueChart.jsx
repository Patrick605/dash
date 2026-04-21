import { useState } from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import './RevenueChart.css';

const getWeekNumber = (date) => {
  const d = new Date(date);
  const firstDay = new Date(d.getFullYear(), d.getMonth(), 1);
  return Math.ceil((d.getDate() + firstDay.getDay()) / 7);
};

const buildChartData = (appointments, view) => {
  const hj = new Date();
  
  if (view === 'Semanas') {
    const weeks = [0, 0, 0, 0, 0];
    appointments.forEach(apt => {
      if (!apt.date) return;
      const d = new Date(apt.date);
      if (d.getMonth() === hj.getMonth() && d.getFullYear() === hj.getFullYear()) {
        const w = Math.min(getWeekNumber(d) - 1, 4);
        weeks[w] += Number(apt.value);
      }
    });
    
    return ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5'].map((name, i) => ({ name, val: weeks[i] }));
  } else {
    const nomesDia = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const dayMap = {};
    nomesDia.forEach(dia => dayMap[dia] = 0);
    
    appointments.forEach(apt => {
      if (!apt.date) return;
      const d = new Date(apt.date);
      if (d.getMonth() === hj.getMonth() && d.getFullYear() === hj.getFullYear()) {
        const dayName = nomesDia[d.getDay()];
        dayMap[dayName] += Number(apt.value);
      }
    });

    return nomesDia.map(n => ({ name: n, val: dayMap[n] }));
  }
};

export default function RevenueChart({ appointments = [] }) {
  const [view, setView] = useState('Dias');
  
  const data = buildChartData(appointments, view);
  const maxVal = Math.max(...data.map(d => d.val), 1); 

  return (
    <div className="chart-wrapper animate-fade-in delay-2">
      <div className="chart-header">
        <h3 className="chart-title">Faturamento Semanal</h3>
        <div className="chart-tabs">
          <button 
            className={`chart-tab ${view === 'Dias' ? 'active' : ''}`}
            onClick={() => setView('Dias')}
          >
            Dias
          </button>
          <button 
            className={`chart-tab ${view === 'Semanas' ? 'active' : ''}`}
            onClick={() => setView('Semanas')}
          >
            Semanas
          </button>
        </div>
      </div>
      
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={data} margin={{ top: 10, left: -20, right: 0, bottom: 0 }}>
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#a0888e', fontSize: 11 }} 
              dy={10}
            />
            <Tooltip 
              cursor={{ fill: 'transparent' }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="chart-tooltip">
                      <p>{`R$ ${payload[0].value}`}</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="val" radius={[4, 4, 4, 4]} maxBarSize={28}>
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.val === maxVal && entry.val > 0 ? '#d48a9a' : '#f4c5d0'} 
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
