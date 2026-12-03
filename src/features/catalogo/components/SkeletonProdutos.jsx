import styles from './SkeletonProdutos.module.css'

// Cartões cinzas no lugar de "Carregando produtos..."
export default function SkeletonProdutos({ quantidade = 6 }) {
  return (
    <div className="grade" role="status" aria-label="Carregando produtos">
      {Array.from({ length: quantidade }, (_, i) => (
        <div key={i} className={styles.card}>
          <div className={`${styles.linha} ${styles.curta}`} />
          <div className={`${styles.linha} ${styles.media}`} />
          <div className={`${styles.linha} ${styles.longa}`} />
          <div className={`${styles.linha} ${styles.media}`} />
          <div className={`${styles.linha} ${styles.botoes}`} />
        </div>
      ))}
    </div>
  )
}