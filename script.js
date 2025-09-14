document.addEventListener('DOMContentLoaded', function() {
    const textToType = "Java developer.";
    const typewriterElement = document.getElementById('typewriter');

    typewriterElement.textContent = '';
    let charindex = 0;

    function type() {
        if (charindex < textToType.length) {
            typewriterElement.textContent += textToType.charAt(charindex);
            charindex++;
            setTimeout(type, 100);
        }
    }
    type();
});