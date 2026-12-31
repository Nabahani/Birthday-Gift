import styles from './FallingLeaves.module.css';

const FallingLeaves = () => {

    const colors = [
        "#D4AF72",
        "#E88B45",
        "#A83245",
        "#C75B39",
        "#F5E8D0",
        "#8F263D"
    ];

    return (
        <div className={styles.fallingLeaves}>
            {
                Array.from({ length: 50 }).map((_, index) => (
                    <span
                        key={index}
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            color: colors[index % colors.length],
                            animationDuration: `${5 + Math.random() * 7}s`,
                            animationDelay: `${Math.random() * 7}s`,
                            "--drift": `${Math.random() * 200 - 100}px`,
                            "--rotate": `${Math.random() * 720}deg`
                        }}
                    >
                        <span className={styles.leafShape}></span>
                    </span>
                ))
            }
        </div>
    )
}

export default FallingLeaves;