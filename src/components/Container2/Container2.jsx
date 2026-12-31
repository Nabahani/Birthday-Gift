
import Button from '../Button';
import styles from './Container2.module.css';
import { useState } from 'react';

const Container2 = ({ setCurrentScene, isPlaying, toggleMusic }) => {
    const name = 'AMINATU';
    const [isExiting, setIsExiting] = useState(false);

    const exitContainer = () => {
        setIsExiting(true);
    };

    const handleAnimationEnd = (event) => {
        if (event.animationName === styles.pageExit) {
            setCurrentScene(2);
        }
    };

    return (
        <>
            <Button isPlaying={isPlaying} toggleMusic={toggleMusic} />

            <div
                className={`${styles.birthdayScene} ${isExiting ? styles.pageExit : ''}`}
                onAnimationEnd={handleAnimationEnd}
            >
                <div className={styles.goldenGlow}></div>

                <div className={styles.container}>
                    <h3 className={styles.title}>
                        {name.split('').map((letter, index) => (
                            <span
                                key={index}
                                style={{ animationDelay: `${index * 0.3}s` }}
                            >
                                {letter}
                            </span>
                        ))}
                    </h3>

                    <p className={styles.title2}>Happy belated birthday!</p>

                    <p className={styles.text}>
                        Some people deserve more than an ordinary birthday wish.
                        They deserve a whole world created just for them.
                    </p>

                    <button
                        className={styles.myButton}
                        onClick={exitContainer}
                        disabled={isExiting}
                    >
                        Read your letter
                    </button>
                </div>
            </div>
        </>
    );
};

export default Container2;
