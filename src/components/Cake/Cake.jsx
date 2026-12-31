
import styles from './Cake.module.css';
import { useState } from 'react';
import Button from '../Button';
import FallingLeaves from '../FallingLeaves/FallingLeaves';

const Cake = ({ setCurrentScene, isPlaying, toggleMusic }) => {
    const [extinguished, setExtinguished] = useState([]);
    const [isExiting, setIsExiting] = useState(false);

    const blowCandles = () => {
        [0, 1, 2, 3, 4].forEach((id, index) => {
            setTimeout(() => {
                setExtinguished(prev =>
                    prev.includes(id) ? prev : [...prev, id]
                );
            }, index * 300);
        });
    };

    const allExtinguished = extinguished.length === 5;

    const nextAction = () => {
        if (allExtinguished) {
            setIsExiting(true);
        } else {
            blowCandles();
        }
    };

    const handleAnimationEnd = (event) => {
        if (event.animationName.includes('pageExit')) {
            setCurrentScene(5);
        }
    };

    return (
        <>
            {allExtinguished && <FallingLeaves />}

            <Button isPlaying={isPlaying} toggleMusic={toggleMusic} />

            <div
                className={`${styles.container} ${isExiting ? styles.pageExit : ''}`}
                onAnimationEnd={handleAnimationEnd}
            >
                <h3 className={styles.title}>A moment just for you</h3>

                <p className={styles.subtitle}>
                    {allExtinguished
                        ? 'May every beautiful wish in your heart find its way to you.'
                        : 'Close your eyes, make a wish, then blow out the candles.'}
                </p>

                <div className={styles.cake}>
                    <div>
                        <div className={styles.candles}>
                            {[0, 1, 2, 3, 4].map(id => (
                                <button
                                    key={id}
                                    className={`${styles.candle} ${extinguished.includes(id) ? styles.out : ''
                                        }`}
                                    onClick={() =>
                                        setExtinguished(prev =>
                                            prev.includes(id)
                                                ? prev
                                                : [...prev, id]
                                        )
                                    }
                                    aria-label={`Candle ${id + 1}`}
                                    disabled={extinguished.includes(id)}
                                />
                            ))}
                        </div>

                        <div className={styles.topTier}></div>
                        <div className={styles.bottomTier}></div>
                        <div className={styles.plate}></div>
                    </div>
                </div>

                <button
                    className={styles.blowButton}
                    onClick={nextAction}
                    disabled={isExiting}
                >
                    {allExtinguished
                        ? 'Receive your prayers'
                        : 'Blow out the candles'}
                </button>
            </div>
        </>
    );
};

export default Cake;
