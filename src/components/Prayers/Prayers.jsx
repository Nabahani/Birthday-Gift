
import { useState } from 'react';
import styles from './Prayers.module.css';
import Button from '../Button';

const Prayers = ({ setCurrentScene, isPlaying, toggleMusic }) => {
    const [litWishes, setLitWishes] = useState([]);
    const [isExiting, setIsExiting] = useState(false);

    const wishes = [
        {
            title: 'Happiness',
            text: 'May Allah fill your days with joy that stays.'
        },
        {
            title: 'Health',
            text: 'May He grant you strength and complete well-being.'
        },
        {
            title: 'Peace',
            text: 'May your heart always find sakinah.'
        },
        {
            title: 'Success',
            text: 'May your efforts be rewarded beyond what you hope.'
        },
        {
            title: 'Protection',
            text: 'May Allah guard you wherever you go.'
        },
        {
            title: 'Blessings',
            text: 'Barakallahu fi umrik. May your life be full of barakah.'
        },
        {
            title: 'Your Future',
            text: 'May what is good for you come easily. Ameen.'
        }
    ];

    const lightLantern = (index) => {
        setLitWishes(prev =>
            prev.includes(index)
                ? prev
                : [...prev, index]
        );
    };

    const nextPage = () => {
        setIsExiting(true);
    };

    const handleAnimationEnd = (event) => {
        if (event.animationName.includes('pageExit')) {
            setCurrentScene(6);
        }
    };

    return (
        <>
            <Button isPlaying={isPlaying} toggleMusic={toggleMusic} />

            <div
                className={`${styles.container} ${isExiting ? styles.pageExit : ''}`}
                onAnimationEnd={handleAnimationEnd}
            >
                <h2 className={styles.title}>
                    Prayers for you
                </h2>

                <p className={styles.subtitle}>
                    Light each lantern.
                </p>

                <div className={styles.wishes}>
                    {wishes.map((wish, index) => (
                        <button
                            key={index}
                            className={`${styles.wish} ${litWishes.includes(index) ? styles.lit : ''
                                }`}
                            style={{
                                animationDelay: `${index * 0.2}s`
                            }}
                            onClick={() => lightLantern(index)}
                            disabled={isExiting}
                        >
                            <span className={styles.lanternGlow}>
                                ✨
                            </span>

                            <b>{wish.title}</b>

                            <span className={styles.wishText}>
                                {wish.text}
                            </span>
                        </button>
                    ))}
                </div>

                <button
                    className={styles.myButton}
                    onClick={nextPage}
                    disabled={isExiting}
                >
                    One last surprise
                </button>
            </div>
        </>
    );
};

export default Prayers;
