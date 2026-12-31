
import Button from '../Button';
import styles from './Envelope.module.css';

const Envelope = ({ isOpen, openGift, setCurrentScene, isPlaying, toggleMusic }) => {
    return (
        <>
            <Button isPlaying={isPlaying} toggleMusic={toggleMusic} />

            <div className={styles.wrapper}>
                <div className={styles.flex}>
                    <div className={`${styles.container} ${isOpen ? styles.envelopeOpened : ''}`}>

                        <div className={styles.envelope}></div>

                        <div className={`${styles.envelopeButton} ${isOpen ? styles.flapOpen : ''}`}></div>

                        <div className={`${styles.envelopeCircle} ${isOpen ? styles.sealDisappear : ''}`}></div>

                        {isOpen && (
                            <span
                                className={styles.transitionTrigger}
                                onAnimationEnd={() => setCurrentScene(1)}
                            />
                        )}
                    </div>

                    <h3 className={styles.text}>
                        Something beautiful is <br />
                        waiting for you, <br />
                        Aminatu...
                    </h3>

                    <button
                        disabled={isOpen}
                        onClick={openGift}
                        className={styles.button}
                    >
                        Open your gift
                    </button>
                </div>
            </div>
        </>
    );
};

export default Envelope;
