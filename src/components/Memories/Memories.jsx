
import { useState } from 'react';
import styles from './Memories.module.css';
import Button from '../Button';
import image1 from '../../assets/image1.jpg';
import image2 from '../../assets/image2.jpg';
import image3 from '../../assets/image3.jpg';
import image4 from '../../assets/image4.jpg';

const Memories = ({ setCurrentScene, isPlaying, toggleMusic }) => {
    const [isExiting, setIsExiting] = useState(false);
    const [openedImageId, setOpenedImageId] = useState(null);

    const images = [
        {
            id: 1,
            image: image1,
            text: 'A smile worth keeping'
        },
        {
            id: 2,
            image: image2,
            text: 'Simply Aminatu'
        },
        {
            id: 3,
            image: image3,
            text: 'A favourite moment'
        },
        {
            id: 4,
            image: image4,
            text: 'Many more to come'
        }
    ];

    const currentImageDetails = images.find(
        image => image.id === openedImageId
    );

    const nextPage = () => {
        setIsExiting(true);
    };

    const handleAnimationEnd = (event) => {
        if (event.animationName.includes('pageExit')) {
            setCurrentScene(4);
        }
    };

    const displayImage = (id) => {
        setOpenedImageId(id);
    };

    const changeImage = (action) => {
        const currentId = openedImageId;

        const nextId = action === 'previous'
            ? (currentId === 1 ? 4 : currentId - 1)
            : (currentId === 4 ? 1 : currentId + 1);

        setOpenedImageId(nextId);
    };

    return (
        <>
            <Button isPlaying={isPlaying} toggleMusic={toggleMusic} />

            <div
                className={`${styles.container} ${isExiting ? styles.pageExit : ''}`}
                onAnimationEnd={handleAnimationEnd}
            >
                <h3 className={styles.title}>
                    A little world of memories
                </h3>

                <p className={styles.subtitle}>
                    Tap a picture to hold it closer.
                </p>

                <div className={styles.imageWrapper}>
                    {images.map((item, index) => (
                        <div
                            className={styles.imageContainer}
                            style={{
                                '--degree': index % 2 === 0 ? '-2deg' : '2deg',
                                animationDelay: `${index * 0.35}s`
                            }}
                            key={item.id}
                            onClick={() => displayImage(item.id)}
                        >
                            <div className={styles.image}>
                                A
                                <img
                                    className={styles.photo}
                                    src={item.image}
                                    alt=''
                                />
                            </div>

                            <p className={styles.text}>
                                {item.text}
                            </p>
                        </div>
                    ))}
                </div>

                <button
                    className={styles.myButton}
                    onClick={nextPage}
                    disabled={isExiting}
                >
                    There's cake
                </button>
            </div>

            {currentImageDetails && (
                <div
                    className={styles.blurContainer}
                    onClick={() => setOpenedImageId(null)}
                >
                    <div
                        className={styles.openedImageContainer}
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className={styles.openImage}>
                            A
                            <img
                                className={styles.photo}
                                src={currentImageDetails.image}
                                alt=''
                            />
                        </div>

                        <p className={styles.imageText}>
                            {currentImageDetails.text}
                        </p>

                        <div className={styles.flexContainer}>
                            <button
                                className={styles.button}
                                onClick={() => changeImage('previous')}
                            >
                                Previous
                            </button>

                            <button
                                className={styles.button}
                                onClick={() => setOpenedImageId(null)}
                            >
                                Close
                            </button>

                            <button
                                className={styles.button}
                                onClick={() => changeImage('next')}
                            >
                                Next
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Memories;
