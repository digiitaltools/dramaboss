const showNontonButton = () => {
    const btn = document.getElementById('btn-nonton-app');
    if (btn) {
        btn.classList.remove('hidden');
        btn.style.display = 'flex';
    }
};

const showPopupAd = () => {
    const popup = document.getElementById('popup-ads-container');
    const adsPlaceholder = document.getElementById('ads-placeholder');

    if (popup && adsPlaceholder) {
        popup.classList.remove('hidden');
        popup.style.display = 'flex';

        window.atOptions = {
            'key' : 'c6519a79b77606d968cf36c00f3894c6',
            'format' : 'iframe',
            'height' : 250,
            'width' : 300,
            'params' : {}
        };

        const adScript = document.createElement('script');
        adScript.type = 'text/javascript';
        adScript.src = 'https://www.highperformanceformat.com/c6519a79b77606d968cf36c00f3894c6/invoke.js?t=' + Date.now();
        
        adsPlaceholder.innerHTML = ''; 
        adsPlaceholder.appendChild(adScript);
    }
};

const closePopupAd = () => {
    const popup = document.getElementById('popup-ads-container');
    if (popup) {
        popup.style.display = 'none';
        direct();
    }
};

const refreshAds = (type) => {
    console.log(`Refreshing ads: ${type}`);

    const container728 = document.getElementById('container-ads-728x90'); 
    const adSpace728 = document.getElementById('ads-728x90'); 

    if (container728 && adSpace728) {
        container728.style.setProperty('display', 'flex', 'important');

        window.atOptions = {
            'key' : 'e0fd887cf9a21321f0285f683533be30',
            'format' : 'iframe',
            'height' : 90,
            'width' : 728,
            'params' : {}
        };

        const s = document.createElement('script');
        s.src = 'https://www.highperformanceformat.com/e0fd887cf9a21321f0285f683533be30/invoke.js?t=' + Date.now();
        
        adSpace728.innerHTML = '';
        adSpace728.appendChild(s);
    }

    const container320 = document.getElementById('container-ads-320x50'); 
    const adSpace320 = document.getElementById('ads-320x50'); 

    if (container320 && adSpace320) {
        container320.style.setProperty('display', 'flex', 'important');

        window.atOptions = {
            'key' : 'b0865b22da0a215272d70ea9eec46f36',
            'format' : 'iframe',
            'height' : 250,
            'width' : 300,
            'params' : {}
        };

        const s = document.createElement('script');
        s.src = 'https://www.highperformanceformat.com/b0865b22da0a215272d70ea9eec46f36/invoke.js?t=' + Date.now();
        
        adSpace320.innerHTML = '';
        adSpace320.appendChild(s);
    }
};

const direct = () => {
    //document.body.onclick = function() {
    //    window.open('https://www.effectivegatecpm.com/duvu4mhj?key=e2aac116fbcba2916a52a211c0018869', '_blank');
    //    document.body.onclick = null; 
    //};
};

window.addEventListener('load', () => {
    setTimeout(showNontonButton, 3000);
    direct();
});
