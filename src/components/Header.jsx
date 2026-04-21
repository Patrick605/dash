import { Scissors } from 'lucide-react';
import './Header.css';

export default function Header() {
  const now = new Date();
  const options = { weekday: 'long', day: 'numeric', month: 'long' };
  const dateString = now.toLocaleDateString('pt-BR', options);

  return (
    <header className="header glass-panel">
      <div className="header-content">
        <div className="logo-container">
          <div className="logo-icon-bg">
            <Scissors className="logo-icon" size={16} strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-title">Dashboard Financeiro</h1>
            <p className="text-subtitle">{dateString.charAt(0).toUpperCase() + dateString.slice(1)}</p>
          </div>
        </div>
        <div className="profile-avatar">
          <img src="https://ui-avatars.com/api/?name=Lash+Designer&background=fdf0f3&color=d48a9a" alt="Profile" />
        </div>
      </div>
    </header>
  );
}
