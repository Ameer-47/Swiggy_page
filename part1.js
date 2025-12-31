document.addEventListener("DOMContentLoaded", () => {

    const headers = document.querySelectorAll('.header_title, .header_tit, .head_title');
    headers.forEach(header => {
        header.addEventListener('click', () => {
            alert(`You clicked on "${header.textContent}"`);
        });
    });

    const scrollWrappers = document.querySelectorAll('.scroll-wrapper, .scroll-wrapp');
    scrollWrappers.forEach(wrapper => {
        wrapper.addEventListener('wheel', (e) => {
            e.preventDefault();
            wrapper.scrollLeft += e.deltaY;
        });
    });

    const clickableItems = document.querySelectorAll('.food_cont, .gro_cont, .info-con, .thum');
    clickableItems.forEach(item => {
        item.addEventListener('click', () => {
            const name = item.querySelector('p') ? item.querySelector('p').textContent : 'Item';
            alert(`You selected ${name}`);
        });
    });

    clickableItems.forEach(item => {
        item.addEventListener('click', () => {
            clickableItems.forEach(i => i.style.borderColor = 'rgba(2,6,12,0.15)');
            item.style.borderColor = '#FF5200';
        });
    });

    clickableItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'scale(1.05)';
            item.style.transition = 'transform 0.3s';
        });
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'scale(1)';
        });
    });

    const siteHeader = document.querySelector('.site_header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            siteHeader.style.backgroundColor = '#FF7A3D';
        } else {
            siteHeader.style.backgroundColor = '#FF5200';
        }
    });

    const pics = document.querySelectorAll('.pic1, .pic2, .pic3, .info-thumb, .thumpu');
    pics.forEach(pic => {
        pic.addEventListener('click', () => {
            if (!pic.style.transform || pic.style.transform === 'scale(1)') {
                pic.style.transform = 'scale(1.2)';
                pic.style.transition = 'transform 0.3s';
            } else {
                pic.style.transform = 'scale(1)';
            }
        });
    });

});
