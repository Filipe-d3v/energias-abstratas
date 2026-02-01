import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import capa from "../../images/capa.png";

export default function Hero() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* HERO */}
      <section style={styles.section}>
        <div
          style={{
            ...styles.container,
            gridTemplateColumns: isMobile ? "1fr" : "1.1fr 0.9fr",
            gap: isMobile ? "48px" : "80px",
            textAlign: isMobile ? "center" : "left",
          }}
        >
          {/* TEXTO */}
          <motion.div
            style={{
              ...styles.textArea,
              alignItems: isMobile ? "center" : "flex-start",
            }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <span style={styles.badge}>Livro Digital</span>

            <h1
              style={{
                ...styles.title,
                fontSize: isMobile ? "40px" : "56px",
              }}
            >
              Energias <br /> Abstratas
            </h1>

            <p
              style={{
                ...styles.subtitle,
                fontSize: isMobile ? "16px" : "18px",
              }}
            >
              A influência das intenções, ambientes e pessoas.
            </p>

            <div
              style={{
                ...styles.actions,
                flexDirection: isMobile ? "column" : "row",
                width: isMobile ? "100%" : "auto",
              }}
            >
              <motion.button
                style={{
                  ...styles.primaryButton,
                  width: isMobile ? "100%" : "auto",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Comprar agora
              </motion.button>

              <motion.button
                style={{
                  ...styles.secondaryButton,
                  width: isMobile ? "100%" : "auto",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Saber mais
              </motion.button>
            </div>
          </motion.div>

          {/* IMAGEM */}
          <motion.div
            style={styles.imageArea}
            initial={{ opacity: 0, scale: 0.9, rotate: -8 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "backOut" }}
            viewport={{ once: true }}
          >
            <img
              src={capa}
              alt="Capa do livro Energias Abstratas"
              style={{
                ...styles.image,
                width: isMobile ? "240px" : "320px",
              }}
            />
          </motion.div>
        </div>
      </section>

      {/* SOBRE O LIVRO */}
      <section style={styles.aboutSection}>
        <motion.div
          style={styles.aboutContainer}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2
            style={{
              ...styles.aboutTitle,
              fontSize: isMobile ? "32px" : "40px",
            }}
          >
            Sobre o Livro
          </h2>

          <p
            style={{
              ...styles.aboutText,
              fontSize: isMobile ? "16px" : "18px",
            }}
          >
            <strong>Energias Abstratas</strong> explora como intenções, ambientes
            e pessoas influenciam diretamente nossa energia diária. Uma obra que
            conecta espiritualidade, filosofia e percepção emocional de forma
            profunda e acessível.
          </p>
        </motion.div>
      </section>
    </>
  );
}

/* ===================== STYLES ===================== */

const styles = {
  section: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #0a0a0a 0%, #111111 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0 24px",
    color: "#ffffff",
  },

  container: {
    width: "100%",
    maxWidth: "1200px",
    display: "grid",
    alignItems: "center",
  },

  textArea: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },

  badge: {
    padding: "6px 14px",
    borderRadius: "999px",
    fontSize: "12px",
    letterSpacing: "1px",
    textTransform: "uppercase",
    background: "rgba(255,255,255,0.08)",
    color: "#e5e5e5",
  },

  title: {
    fontWeight: 300,
    lineHeight: "1.1",
    letterSpacing: "-1px",
  },

  subtitle: {
    color: "#a3a3a3",
    maxWidth: "420px",
    lineHeight: "1.6",
  },

  actions: {
    display: "flex",
    gap: "16px",
    marginTop: "16px",
  },

  primaryButton: {
    padding: "16px 32px",
    borderRadius: "16px",
    border: "none",
    background: "#ffffff",
    color: "#0a0a0a",
    fontSize: "16px",
    fontWeight: 500,
    cursor: "pointer",
  },

  secondaryButton: {
    padding: "16px 32px",
    borderRadius: "16px",
    background: "transparent",
    border: "1px solid rgba(255,255,255,0.2)",
    color: "#ffffff",
    fontSize: "16px",
    cursor: "pointer",
  },

  imageArea: {
    display: "flex",
    justifyContent: "center",
  },

  image: {
    borderRadius: "24px",
    boxShadow: "0 60px 120px rgba(0,0,0,0.7)",
  },

  aboutSection: {
    background: "linear-gradient(180deg, #111111 0%, #1a1a1a 100%)",
    padding: "100px 24px",
    display: "flex",
    justifyContent: "center",
  },

  aboutContainer: {
    maxWidth: "800px",
    textAlign: "center",
  },

  aboutTitle: {
    fontWeight: 401,
    marginBottom: "24px",
  },

  aboutText: {
    lineHeight: "1.8",
    color: "#cccccc",
  },
};
