import { useEffect } from 'react';

export const useConsoleProtection = () => {
    useEffect(() => {
        // 1. Disable Right Click
        const handleContextMenu = (e) => {
            e.preventDefault();
        };

        // 2. Disable Keyboard Shortcuts (F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U)
        const handleKeyDown = (e) => {
            // F12
            if (e.key === 'F12') {
                e.preventDefault();
            }

            // Ctrl+Shift+I (Mac: Cmd+Option+I)
            if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'I') {
                e.preventDefault();
            }

            // Ctrl+Shift+J (Mac: Cmd+Option+J)
            if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'J') {
                e.preventDefault();
            }

            // Ctrl+U (View Source)
            if ((e.ctrlKey || e.metaKey) && e.key === 'u') {
                e.preventDefault();
            }
        };

        // 3. Console Warning Message
        const showWarning = () => {
            const warningTitleCSS = 'color: red; font-size: 60px; font-weight: bold; -webkit-text-stroke: 1px black;';
            const warningDescCSS = 'font-size: 18px; color: black;';

            console.clear();
            console.log('%cDUR!', warningTitleCSS);
            console.log('%cBu alan geliştiriciler içindir. Buraya herhangi bir kod yapıştırmak güvenliğinizi tehlikeye atabilir.', warningDescCSS);
            console.log('%cStop!', warningTitleCSS);
            console.log('%cThis is a browser feature intended for developers. If someone told you to copy-paste something here to enable a feature or "hack" someone\'s account, it is a scam and will give them access to your account.', warningDescCSS);
        };

        document.addEventListener('contextmenu', handleContextMenu);
        document.addEventListener('keydown', handleKeyDown);

        // Show warning initially and periodically clear/show to keep it visible
        showWarning();
        const interval = setInterval(showWarning, 2000); // Optional: keep clearing to annoy those who open it

        return () => {
            document.removeEventListener('contextmenu', handleContextMenu);
            document.removeEventListener('keydown', handleKeyDown);
            clearInterval(interval);
        };
    }, []);
};
