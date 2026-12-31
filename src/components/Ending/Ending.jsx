
import { useEffect, useState } from 'react';
import styles from './Ending.module.css';
import Button from '../Button';

const Ending = ({ setCurrentScene, setIsOpen, isPlaying, toggleMusic }) => {
    const [isExiting, setIsExiting] = useState(false);
    const [petals, setPetals] = useState([]);

    const createPetals = (amount) => {
        const newPetals = Array.from({ length: amount }, (_, index) => ({
            id: `${Date.now()}-${Math.random()}-${index}`,
            left: Math.random() * 100,
            size: 7 + Math.random() * 9,
            duration: 5 + Math.random() * 7,
            delay: Math.random() * 2,
            drift: -60 + Math.random() * 120,
            rotation: Math.random() * 360,
            color: ['#d9b878', '#e8b4b8', '#f8f0e3'][
                Math.floor(Math.random() * 3)
            ],
        }));

        setPetals((previous) => [...previous, ...newPetals]);
    };

    useEffect(() => {
        createPetals(120);
    }, []);

    const reset = () => setIsExiting(true);

    const handleAnimationEnd = (event) => {
        if (
            event.target === event.currentTarget &&
            event.animationName.includes('pageExit')
        ) {
            setIsOpen(false);
            setCurrentScene(0);
        }
    };

    return (
        <>
            <Button isPlaying={isPlaying} toggleMusic={toggleMusic} />

            <div
                className={`${styles.container} ${isExiting ? styles.pageExit : ''}`}
                onAnimationEnd={handleAnimationEnd}
            >
                <div className={styles.petals}>
                    {petals.map((petal) => (
                        <span
                            key={petal.id}
                            className={styles.petal}
                            style={{
                                left: `${petal.left}%`,
                                width: `${petal.size}px`,
                                height: `${petal.size * 1.5}px`,
                                backgroundColor: petal.color,
                                animationDuration: `${petal.duration}s`,
                                animationDelay: `${petal.delay}s`,
                                '--drift': `${petal.drift}px`,
                                '--rotation': `${petal.rotation}deg`,
                            }}
                        />
                    ))}
                </div>

                <div className={styles.message}>
                    <p className={styles.greeting}>Dear Sister,</p>

                    <p>
                        No matter how late this celebration comes, you will never be less special.
                    </p>

                    <p>
                        You deserve happiness, beautiful moments and all the goodness life has to offer.
                    </p>

                    <p className={styles.birthday}>
                        Happy Birthday, my dear sister.
                    </p>

                    <p className={styles.signature}>With love, Your Brother Nabahani</p>
                    <p className={styles.signature}></p>
                </div>

                <button
                    className={styles.myButton}
                    onClick={() => createPetals(120)}
                >
                    Shower petals
                </button>

                <button
                    className={styles.restart}
                    onClick={reset}
                >
                    Open the gift again
                </button>
            </div>
        </>
    );
};

export default Ending;
