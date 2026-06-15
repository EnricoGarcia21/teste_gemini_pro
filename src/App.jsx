import React, { useRef, useState, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';

// --- Componente 3D: Esfera de Partículas ---
function EsferaParticulas({ isMobile }) {
  const ref = useRef();
  
  // Otimização: reduz a quantidade de partículas em dispositivos móveis
  const quantidadeParticulas = isMobile ? 2000 : 5500;
  
  // Gera as posições das partículas dentro de uma esfera perfeitamente distribuída
  const posicoes = useMemo(() => {
    return random.inSphere(new Float32Array(quantidadeParticulas * 3), { radius: 1.5 });
  }, [quantidadeParticulas]);

  useFrame((state, delta) => {
    // Rotação autônoma sutil e contínua
    ref.current.rotation.x -= delta / 15;
    ref.current.rotation.y -= delta / 20;

    // Interatividade com o mouse (efeito parallax suave)
    // state.pointer contém coordenadas normalizadas (-1 a +1)
    const targetX = (state.pointer.x * Math.PI) / 4;
    const targetY = (state.pointer.y * Math.PI) / 4;

    // Interpolação (Lerp) para suavizar a transição em direção ao mouse
    ref.current.rotation.y += 0.05 * (targetX - ref.current.rotation.y);
    ref.current.rotation.x += 0.05 * (targetY - ref.current.rotation.x);
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={posicoes} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#00ffff" // Ciano Neon
          size={0.012}
          sizeAttenuation={true}
          depthWrite={false}
          blending={2} // Blending aditivo para criar o efeito de brilho/neon
        />
      </Points>
    </group>
  );
}

// --- Componente Principal da Página ---
export default function PaginaInovacaoEspacial() {
  const [isMobile, setIsMobile] = useState(false);

  // Monitora o tamanho da tela para otimização em tempo real
  useEffect(() => {
    const checarMobile = () => setIsMobile(window.innerWidth < 768);
    checarMobile(); // Checagem inicial
    window.addEventListener('resize', checarMobile);
    return () => window.removeEventListener('resize', checarMobile);
  }, []);

  return (
    <div style={{ 
      width: '100vw', 
      height: '100vh', 
      backgroundColor: '#010314', // Azul profundo, quase preto
      position: 'relative', 
      overflow: 'hidden' 
    }}>
      
      {/* Container do Three.js (Z-index base) */}
      <Canvas camera={{ position: [0, 0, 3] }}>
        <EsferaParticulas isMobile={isMobile} />
      </Canvas>

      {/* Interface sobreposta: Menu Minimalista */}
      <nav style={{
        position: 'absolute', top: 0, width: '100%', padding: '30px 50px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        color: 'white', fontFamily: 'system-ui, sans-serif', zIndex: 10,
        boxSizing: 'border-box'
      }}>
        <h1 style={{ 
          fontSize: '1.2rem', margin: 0, fontWeight: '800', 
          letterSpacing: '3px', color: '#00ffff' 
        }}>
          NEXUS
        </h1>
        <ul style={{ 
          display: 'flex', gap: '40px', listStyle: 'none', margin: 0, padding: 0,
          fontSize: '0.9rem', fontWeight: '300', letterSpacing: '1px'
        }}>
          <li style={{ cursor: 'pointer', transition: 'color 0.3s' }}>Missão</li>
          <li style={{ cursor: 'pointer', transition: 'color 0.3s' }}>Ecossistema</li>
          <li style={{ cursor: 'pointer', transition: 'color 0.3s' }}>Contato</li>
        </ul>
      </nav>

      {/* Interface sobreposta: Bloco Glassmorphism (Visão da Empresa) */}
      <div style={{
        position: 'absolute', top: '50%', left: isMobile ? '5%' : '12%', 
        transform: 'translateY(-50%)',
        width: isMobile ? '90%' : '400px', 
        padding: '40px',
        background: 'rgba(255, 255, 255, 0.03)', // Fundo ultra-transparente
        backdropFilter: 'blur(16px)', // O segredo do Glassmorphism
        WebkitBackdropFilter: 'blur(16px)', 
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '20px',
        color: 'white',
        fontFamily: 'system-ui, sans-serif',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        zIndex: 10,
        boxSizing: 'border-box'
      }}>
        <div style={{
          width: '40px', height: '4px', backgroundColor: '#00ffff', marginBottom: '20px'
        }} />
        <h2 style={{ fontSize: '2.5rem', marginBottom: '20px', fontWeight: '600', lineHeight: '1.1' }}>
          Inovação<br/>Espacial
        </h2>
        <p style={{ lineHeight: '1.7', fontSize: '1rem', color: '#b0b8c4', marginBottom: '30px' }}>
          Nossa visão transcende a infraestrutura tradicional. Desenhamos arquiteturas invisíveis e sistemas inteligentes que reagem de forma fluida, transformando dados brutos em uma galáxia de possibilidades conectadas.
        </p>
        <button style={{
          padding: '12px 30px', background: 'transparent',
          border: '1px solid #00ffff', color: '#00ffff', 
          borderRadius: '50px', fontWeight: '500', letterSpacing: '1px',
          cursor: 'pointer', transition: 'all 0.3s ease',
          boxShadow: '0 0 10px rgba(0, 255, 255, 0.2)'
        }}>
          Explorar Fronteiras
        </button>
      </div>
    </div>
  );
}