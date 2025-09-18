 // Mobile menu toggle functionality
    document.querySelector('.mobile-menu-btn').addEventListener('click', function() {
        const navList = document.querySelector('.nav-list');
        navList.classList.toggle('active');
    });

    // Mobile dropdown functionality
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                this.classList.toggle('active');
            }
        });
    });