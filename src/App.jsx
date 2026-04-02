import { AppProvider, useAppContext } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardPage from './components/DashboardPage';
import TransactionList from './components/TransactionList';
import InsightsPanel from './components/InsightsPanel';
import './App.css';

function AppContent() {
  const { state } = useAppContext();
  return (
    <div className="app-layout" id="app-layout">
      <Sidebar />
      <div className="main-content">
        <Header />
        <main className="page-content" id="page-content">
          {state.activeTab === 'dashboard'    && <DashboardPage />}
          {state.activeTab === 'transactions' && <TransactionList />}
          {state.activeTab === 'insights'     && <InsightsPanel />}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
