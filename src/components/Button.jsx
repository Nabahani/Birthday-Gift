
const Button = ({ isPlaying, toggleMusic }) => {

    return (
        <div className="right">
            <button
                className="outline-btn"
                onClick={toggleMusic}
            >
                {isPlaying ? 'Pause music' : 'Play music'}
            </button>
        </div>
    )
}

export default Button;
