import { Container, Button } from "react-bootstrap";
import { 
  FaBolt, 
  FaFlag, 
  FaClock, 
  FaTrophy,
  FaRocket,
  FaBrain,
  FaDownload,
  FaCar
} from "react-icons/fa";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section 
     id="home"
      ref={ref}
      className="parallax d-flex align-items-center text-center position-relative overflow-hidden"
      style={{
        paddingTop: "100px",
        width: "100%", 
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        background: "radial-gradient(circle at 10% 30%, #0a0f1f, #030514)"
      }}
    >
    
      
      
      {/* Animated background elements with new palette */}
      <motion.div  id="home"
        className="position-absolute w-100 h-100" 
        style={{ 
          zIndex: 1,
          y: textY
        }}
      >
        <div className="floating-icon position-absolute" style={{ top: '15%', left: '5%', opacity: 0.1 }}>
          <FaCar size={80} color="#ffd700" />
        </div>
        <div className="floating-icon position-absolute" style={{ top: '70%', left: '90%', opacity: 0.1, animationDelay: '2s' }}>
          <FaRocket size={90} color="#e36414" />
        </div>
        <div className="floating-icon position-absolute" style={{ top: '80%', left: '10%', opacity: 0.1, animationDelay: '1s' }}>
          <FaBrain size={70} color="#fca311" />
        </div>
        <div className="floating-icon position-absolute" style={{ top: '25%', left: '85%', opacity: 0.1, animationDelay: '3s' }}>
          <FaTrophy size={60} color="#ffe30a" />
        </div>
        <div className="floating-icon position-absolute" style={{ top: '45%', left: '15%', opacity: 0.1, animationDelay: '4s' }}>
          <FaClock size={65} color="#ffd700" />
        </div>
      </motion.div>

      {/* Gradient overlay with new colors - extremely subtle */}
      <div 
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(255, 227, 10, 0.03) 0%, rgba(227, 100, 20, 0.03) 70%)',
          pointerEvents: 'none',
          zIndex: 2
        }}
      />


      

      {/* Content with parallax */}
      <motion.div 
        style={{ 
          y: textY,
          opacity,
          width: '100%',
          position: 'relative',
          zIndex: 3
        }}
      >
        <Container className="position-relative">
          {/* Premium Badge with subtle glass effect */}
          <motion.div 
            className="mb-5" 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span 
              className="badge px-4 py-2" 
              style={{ 
                background: 'rgba(10, 15, 31, 0.3)',
                border: '1px solid rgba(255, 227, 10, 0.3)',
                borderRadius: '100px',
                color: '#ffd700',
                fontSize: '0.85rem',
                letterSpacing: '3px',
                fontWeight: '500',
                backdropFilter: 'blur(2px)',
                WebkitBackdropFilter: 'blur(2px)',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
              }}
            >
              <span style={{ color: '#e36414', marginRight: '8px' }}>⚡</span>
              RIDDLE RACE · BETA
            </span>
          </motion.div>

          {/* Main Title with Glass Effect */}
          <motion.div 
            className="position-relative"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h1 
              className="display-1 fw-bold mb-3"
              style={{
                color: '#FFFFFF',
                textShadow: '0 0 20px rgba(255, 227, 10, 0.3)',
                letterSpacing: '-2px',
                lineHeight: '1.1'
              }}
            >
              RIDDLE{' '}
              <span style={{ 
                color: '#e36414',
                textShadow: '0 0 30px rgba(227, 100, 20, 0.4)',
                position: 'relative'
              }}>
                RACE
                <span 
                  style={{
                    position: 'absolute',
                    bottom: '10px',
                    left: '0',
                    width: '100%',
                    height: '6px',
                    background: 'rgba(255, 227, 10, 0.1)',
                    borderRadius: '3px',
                    zIndex: -1
                  }}
                />
              </span>
            </h1>
          </motion.div>

          {/* Animated Subtitle with subtle glass effect */}
          <motion.div 
            className="mt-4 mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h4 
              className="mx-auto"
              style={{
                color: '#ffd700',
                fontSize: '1rem',
                fontWeight: '400',
                letterSpacing: '4px',
                textTransform: 'uppercase',
                border: '1px solid rgba(255, 227, 10, 0.3)',
                display: 'inline-block',
                padding: '12px 30px',
                borderRadius: '50px',
                background: 'rgba(10, 15, 31, 0.2)',
                backdropFilter: 'blur(2px)',
                WebkitBackdropFilter: 'blur(2px)',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
              }}
            >
              Race Your Knowledge · Beat The Clock
            </h4>
          </motion.div>

          {/* Value Proposition with better visibility */}
          <motion.p 
            className="mx-auto mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{
              color: '#FFFFFF',
              fontSize: '1.25rem',
              maxWidth: '700px',
              lineHeight: '1.8',
              fontWeight: '400',
              textShadow: '0 1px 2px rgba(0,0,0,0.2)'
            }}
          >
            <span style={{ color: '#ffd700', fontWeight: '600' }}>Break the gates, answer fast, drive through</span>{' '}
            and win amazing rewards in this interactive speed quiz.
          </motion.p>

          {/* Feature Cards with subtle glass effect */}
          <motion.div 
            className="d-flex justify-content-center gap-3 mb-4 flex-wrap" 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {[
              { icon: <FaBolt />, text: 'Break Gates', color: '#ffd700' },
              { icon: <FaClock />, text: 'Beat Clock', color: '#e36414' },
              { icon: <FaFlag />, text: 'Level 01', color: '#fca311' }
            ].map((feature, index) => (
              <div
                key={index}
                className="d-flex align-items-center gap-2 px-4 py-3"
                style={{
                  background: 'rgba(10, 15, 31, 0.2)',
                  backdropFilter: 'blur(2px)',
                  WebkitBackdropFilter: 'blur(2px)',
                  border: `1px solid ${feature.color}20`,
                  borderRadius: '12px',
                  transition: 'all 0.3s ease',
                  cursor: 'default',
                  boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = feature.color;
                  e.currentTarget.style.background = 'rgba(10, 15, 31, 0.3)';
                  e.currentTarget.style.boxShadow = `0 4px 20px ${feature.color}30`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = `${feature.color}20`;
                  e.currentTarget.style.background = 'rgba(10, 15, 31, 0.2)';
                  e.currentTarget.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
                }}
              >
                <span style={{ color: feature.color, fontSize: '1.2rem' }}>{feature.icon}</span>
                <span style={{ color: '#FFFFFF', fontSize: '0.95rem', fontWeight: '500' }}>{feature.text}</span>
              </div>
            ))}
          </motion.div>

          {/* Download Button */}
          <motion.div 
            className="d-flex justify-content-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <Button 
              className="border-0 px-4 py-2 d-inline-flex align-items-center gap-2"
              style={{
                background: 'rgba(255, 227, 10, 0.1)',
                borderRadius: '50px',
                fontSize: '0.95rem',
                fontWeight: '500',
                color: '#ffd700',
                border: '1px solid rgba(255, 227, 10, 0.3)',
                backdropFilter: 'blur(4px)',
                transition: 'all 0.3s ease'
              }}
              onClick={() => window.open("#", "_blank")}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 227, 10, 0.2)';
                e.currentTarget.style.borderColor = '#ffd700';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 227, 10, 0.1)';
                e.currentTarget.style.borderColor = 'rgba(255, 227, 10, 0.3)';
              }}
            >
              <FaDownload size={14} color="#ffd700" /> Download App
            </Button>
          </motion.div>

        
          <motion.div 
            className="text-center mt-5" 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <div className="d-flex justify-content-center gap-1">
              <span style={{ color: '#ffd700', fontSize: '0.7rem' }}>⚡</span>
              <span style={{ color: '#e36414', fontSize: '0.7rem' }}>⚡</span>
              <span style={{ color: '#fca311', fontSize: '0.7rem' }}>⚡</span>
            </div>
          </motion.div>
        </Container>
      </motion.div>

      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }

        .floating-icon {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
