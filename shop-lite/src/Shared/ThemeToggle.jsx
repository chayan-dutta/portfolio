const ThemeToggle = ({ currentTheme, onToggle }) => {

    return (
        <>
            <p>Current Theme: {currentTheme}</p>

            <button onClick={onToggle}>
                Toggle Theme
            </button>
        </>
    );
};

export default ThemeToggle;