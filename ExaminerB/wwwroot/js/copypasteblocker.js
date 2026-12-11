window.examLockdown = {
    enable: function () {
        // Prevent copying, cutting, and pasting
        ['copy', 'cut', 'paste'].forEach(function(event) {
            document.addEventListener(event, function(e) {
                e.preventDefault();
                // Optional: You can return a prompt here, or silently block
                // console.warn('Copy/Paste is disabled during the exam.');
            });
        });
        // Disable right-click menu to prevent copying through the menu
        document.addEventListener('contextmenu', function(e) {
            e.preventDefault();
        });
        // Optional: Disable text selection to increase copying difficulty
        document.body.style.userSelect = 'none';
        document.body.style.webkitUserSelect = 'none';
    },
    disable: function () {
        // If you need to restore functionality after the exam ends, you can add corresponding removal logic here
        // For simplicity, exam pages usually just let the page refresh
    }
};