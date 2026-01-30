import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

// Test simple pour vérifier que React fonctionne
function TestApp() {
    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            color: 'white',
            fontSize: '24px',
            flexDirection: 'column',
            gap: '20px'
        }}>
            <h1>✅ React Fonctionne!</h1>
            <p>Le frontend est opérationnel</p>
            <button
                onClick={() => window.location.href = '/connexion'}
                style={{
                    padding: '12px 24px',
                    fontSize: '16px',
                    background: '#4338ca',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer'
                }}
            >
                Aller à la page de connexion
            </button>
        </div>
    )
}

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <TestApp />
    </StrictMode>,
)
