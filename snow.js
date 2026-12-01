document.addEventListener('DOMContentLoaded', () => {
    function createSnowflake() {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.innerHTML = '❄';
        
        // Randomize position and style
        snowflake.style.left = Math.random() * 100 + 'vw';
        snowflake.style.animationDuration = (Math.random() * 5 + 5) + 's';
        snowflake.style.fontSize = (Math.random() * 15 + 10) + 'px';
        snowflake.style.opacity = Math.random() * 0.6 + 0.2;
        
        // Add to the page
        document.body.appendChild(snowflake);
        
        // Remove the snowflake after 10 seconds to prevent memory leaks
        setTimeout(() => snowflake.remove(), 10000);
    }

    // Create a new snowflake every 150ms
    setInterval(createSnowflake, 150);
});
