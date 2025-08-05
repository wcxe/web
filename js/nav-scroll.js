ocument.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links (导航链接平滑滚动)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const navbar = document.getElementById('navbar');
    const homeSection = document.getElementById('home');
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    // Function to update the active navigation link (更新激活导航链接的函数)
    function updateActiveNavLink() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // Check if the current scroll position is within the section (检查当前滚动位置是否在某个部分内)
            if (window.scrollY >= sectionTop - 100) { 
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active-nav-link');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active-nav-link');
            }
        });

        mobileNavLinks.forEach(link => {
            link.classList.remove('bg-orange-500');
            link.classList.remove('text-white');
            link.classList.add('text-white');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('bg-orange-500');
                link.classList.add('text-white');
            }
        });
    }

    // Function to handle navbar background on scroll (处理滚动时导航栏背景的函数)
    function handleNavbarBackground() {
        // Determine the scroll threshold (设置滚动阈值)
        const scrollThreshold = homeSection.offsetHeight;

        if (window.scrollY > scrollThreshold) {
            // When scrolled past the first section, make the navbar semi-transparent (滚动过第一个版块后，使导航栏半透明)
            navbar.classList.add('bg-black/50', 'navbar-shadow');
        } else {
            // When at the top, make the navbar transparent (在顶部时，使导航栏透明)
            navbar.classList.remove('bg-black/50', 'navbar-shadow');
        }
    }

    // Listen for scroll events to update the active navigation link and navbar background (监听滚动事件以更新激活的导航链接和导航栏背景)
    window.addEventListener('scroll', () => {
        updateActiveNavLink();
        handleNavbarBackground();
    });
    
    // Toggle mobile menu visibility on button click (点击按钮切换移动菜单可见性)
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Close mobile menu when a link is clicked (点击链接时关闭移动菜单)
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });

    // Call the functions on initial load (在初始加载时调用函数)
    updateActiveNavLink();
    handleNavbarBackground();

    // Intersection Observer for scroll fade-in/fade-out animation
    // 使用 Intersection Observer 实现滚动淡入淡出动画
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add 'show' class when the section enters the viewport (当版块进入视口时添加 'show' 类)
                entry.target.classList.add('show');
            } else {
                // Remove 'show' class when the section leaves the viewport (当版块离开视口时移除 'show' 类)
                entry.target.classList.remove('show');
            }
        });
    }, {
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the item is visible (当项目 10% 可见时触发)
    });

    // Start observing all sections (开始观察所有版块)
    sections.forEach(section => {
        observer.observe(section);
    });
});