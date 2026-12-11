// exam-lockdown.js
window.examLockdown = (function () {
    const preventEvent = (e) => e.preventDefault();
    const preventContext = (e) => e.preventDefault();

    return {
        enable: function () {
            ['copy', 'cut', 'paste'].forEach(event => {
                document.addEventListener(event, preventEvent, false);
            });
            document.addEventListener('contextmenu', preventContext, false);
            document.body.style.userSelect = 'none';
            document.body.style.webkitUserSelect = 'none';
        },
        disable: function () {
            ['copy', 'cut', 'paste'].forEach(event => {
                document.removeEventListener(event, preventEvent, false);
            });
            document.removeEventListener('contextmenu', preventContext, false);
            document.body.style.userSelect = '';
            document.body.style.webkitUserSelect = '';
        }
    };
})();