import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { Navbar } from './components/Layout/Navbar';
import { WalletModal } from './components/WalletModal/WalletModal';
import { HomePage } from './pages/HomePage';
import { ListingsPage } from './pages/ListingsPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { DashboardPage } from './pages/DashboardPage';

const AppContent: React.FC = () => {
  // Estado para controlar a abertura do modal de conexão da carteira
  const [walletModalOpen, setWalletModalOpen] = useState(false);
  // Estado para armazenar o endereço da carteira conectada
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  // Estado para armazenar mensagens de erro relacionadas à conexão da carteira
  const [walletError, setWalletError] = useState<string | null>(null);
  const [favorites, setFavorites] = useState(['1', '4']);
  const navigate = useNavigate();

  // Detecta se MetaMask está instalada no navegador
  const isMetaMaskInstalled = typeof window !== 'undefined' && (window as any).ethereum;

  // Função chamada ao clicar no botão "Connect Wallet"; abre o modal e limpa erros anteriores
  const handleConnectWallet = () => {
    setWalletModalOpen(true);
    setWalletError(null);
  };

  /**
   * Solicita conexão com a MetaMask e captura o endereço da carteira.
   * Trata erros como ausência da extensão ou rejeição do usuário.
   */
  const connectMetaMask = async () => {
    setWalletError(null);
    try {
      if (!isMetaMaskInstalled) {
        setWalletError('MetaMask não encontrada.');
        return;
      }
      const ethereum = (window as any).ethereum;
      // Solicita permissão para acessar as contas do usuário
      const accounts = await ethereum.request({ method: 'eth_requestAccounts' });
      if (accounts && accounts.length > 0) {
        setWalletAddress(accounts[0]);
        setWalletModalOpen(false);
      } else {
        setWalletError('Nenhuma conta encontrada.');
      }
    } catch (err: any) {
      // 4001 = usuário rejeitou a conexão
      if (err.code === 4001) {
        setWalletError('Conexão rejeitada pelo usuário.');
      } else {
        setWalletError('Erro ao conectar: ' + (err.message || 'desconhecido'));
      }
    }
  };

  // Função utilitária para abreviar o endereço da carteira (ex: 0x1234...abcd)
  const getShortAddress = (addr: string) => addr.slice(0, 6) + '...' + addr.slice(-4);

  const handleToggleFavorite = (propertyId: string) => {
    setFavorites(prev => 
      prev.includes(propertyId)
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const handlePropertyClick = (propertyId: string) => {
    navigate(`/property/${propertyId}`);
  };

  return (
    <>
      {/* Navbar recebe props para controlar o botão de conexão e exibir o endereço */}
      <Navbar 
        onConnectWallet={handleConnectWallet}
        onDisconnectWallet={() => {
          setWalletAddress(null);
          setWalletModalOpen(false);
        }}
        walletConnected={!!walletAddress}
        walletAddress={walletAddress ? getShortAddress(walletAddress) : undefined}
      />
      {/* Modal de conexão de carteira, exibido quando walletModalOpen=true */}
      <WalletModal
        isOpen={walletModalOpen}
        onClose={() => setWalletModalOpen(false)}
        onConnectMetaMask={connectMetaMask}
        error={walletError || undefined}
        isMetaMaskInstalled={!!isMetaMaskInstalled}
      />
      <Routes>
        <Route 
          path="/" 
          element={
            <HomePage 
              onToggleFavorite={handleToggleFavorite}
              onPropertyClick={handlePropertyClick}
            />
          } 
        />
        <Route 
          path="/listings" 
          element={
            <ListingsPage 
              onToggleFavorite={handleToggleFavorite}
              onPropertyClick={handlePropertyClick}
            />
          } 
        />
        <Route 
          path="/property/:id" 
          element={<PropertyDetailPage onToggleFavorite={handleToggleFavorite} />} 
        />
        <Route 
          path="/favorites" 
          element={
            <FavoritesPage 
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onPropertyClick={handlePropertyClick}
            />
          } 
        />
        <Route 
          path="/dashboard" 
          element={
            <DashboardPage 
              walletConnected={!!walletAddress}
              onConnectWallet={handleConnectWallet}
            />
          } 
        />
      </Routes>
    </>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;