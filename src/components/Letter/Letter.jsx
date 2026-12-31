
import { useState } from 'react';
import styles from './Letter.module.css';
import Button from '../Button';

const Letter = ({ setCurrentScene, isPlaying, toggleMusic }) => {
    const [isExiting, setIsExiting] = useState(false);

    const nextPage = () => {
        setIsExiting(true);
    };

    const handleAnimationEnd = (event) => {
        if (event.animationName.includes('pageExit')) {
            setCurrentScene(3);
        }
    };

    return (
        <>
            <Button isPlaying={isPlaying} toggleMusic={toggleMusic} />

            <div
                className={`${styles.container} ${isExiting ? styles.pageExit : ''}`}
                onAnimationEnd={handleAnimationEnd}
            >
                <h3 className={styles.title}>A letter from the heart</h3>

                <div className={styles.letterBorder}>
                    <div className={styles.letter}>
                        <p className={styles.text}>My dear Aminatu,</p>

                        <p className={styles.text}>
                            I didn't get to celebrate you properly yesterday, and I'm truly sorry.
                            Being late does not mean you were an afterthought.
                        </p>

                        <p className={styles.text}>
                            You are special to me in a way I don't say often enough.
                            I appreciate you, and I am grateful to Allah that you are my sister.
                        </p>

                        <p className={styles.text}>
                            I pray this new year of your life meets you gently:
                            with good health, a peaceful heart, open doors and dreams that come true.
                        </p>

                        <p className={styles.text}>
                            Keep being yourself. I am cheering for you.
                        </p>

                        <p className={styles.text}>
                            With love,<br />
                            Your Brother,<br />
                            Nabahani ❤️
                        </p>
                    </div>
                </div>

                <button
                    className={styles.myButton}
                    onClick={nextPage}
                    disabled={isExiting}
                >
                    See your scrapbook
                </button>
            </div>
        </>
    );
};

export default Letter;
