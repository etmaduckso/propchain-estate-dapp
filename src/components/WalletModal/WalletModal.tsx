import React from 'react';

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnectMetaMask: () => void;
  error?: string;
  isMetaMaskInstalled: boolean;
}

/**
 * Modal simples para conexão de carteira.
 * Lista MetaMask como opção e exibe mensagens de erro ou instrução para instalar.
 */
export const WalletModal: React.FC<WalletModalProps> = ({
  isOpen,
  onClose,
  onConnectMetaMask,
  error,
  isMetaMaskInstalled,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-sm relative">
        <button
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-700"
          onClick={onClose}
          aria-label="Fechar modal"
        >
          ×
        </button>
        <h2 className="text-lg font-bold mb-4">Conectar Carteira</h2>
        {isMetaMaskInstalled ? (
          <button
            className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-black rounded-lg font-medium mb-2"
            onClick={onConnectMetaMask}
          >
            <img src="https://raw.githubusercontent.com/MetaMask/brand-resources/master/SVG/metamask-fox.svg" alt="MetaMask" className="w-6 h-6" />
            <span>MetaMask</span>
          </button>
        ) : (
          <div className="mb-2 text-red-600">
            MetaMask não encontrada. <a href="https://metamask.io/download/" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">Instale aqui</a>.
          </div>
        )}
        {error && <div className="text-red-600 text-sm mt-2">{error}</div>}
      </div>
    </div>
  );
};
