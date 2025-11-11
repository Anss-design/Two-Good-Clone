function menu_section() {
    let menu = document.querySelector('.menu-icon');
    let full = document.querySelector('#menu-container');
    let nav_img = document.querySelector('.nav-logo');
    let nav_img2 = document.querySelector('.nav-logo2');
    let menuIcon = document.querySelector('.menu-icon i');
    let links = document.querySelectorAll('.links a'); // Select all <a> inside .links

    let flag = 0;

    menu.addEventListener('click', function () {
        if (flag === 0) {
            full.style.top = "0";
            full.style.opacity = "1";
            full.style.visibility = "visible";

            links.forEach(link => {
                link.style.color = "white"; // Change text color of each link
            });

            nav_img.style.opacity = "0";
            nav_img2.style.opacity = "0";
            menuIcon.className = 'ri-close-fill';
            flag = 1;
        } else {
            // Start closing animation
            full.style.top = "-100%";
            full.style.opacity = "0";

            // Wait until transition ends before hiding visibility and resetting colors
            full.addEventListener('transitionend', function hideMenu() {
                full.style.visibility = "hidden";

                links.forEach(link => {
                    link.style.color = "black"; // Reset text color to black
                });

                nav_img.style.opacity = "1";
                nav_img2.style.opacity = "1";
                menuIcon.className = 'ri-menu-line';

                // Remove the event listener after it runs once
                full.removeEventListener('transitionend', hideMenu);
            });

            flag = 0;
        }
    });


}
function loader() {
    window.addEventListener("load", function () {
        const loader = document.querySelector(".loading");

        setTimeout(() => {
            loader.style.transition = "opacity 0.5s ease";
            loader.style.opacity = "0";
            setTimeout(() => {
                loader.style.display = "none";
            }, 500);
        }, 8000);
    });
}
function locomotive_animations() {
    gsap.registerPlugin(ScrollTrigger);

    // Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

    const locoScroll = new LocomotiveScroll({
        el: document.querySelector("#main"),
        smooth: true
    });
    // each time Locomotive Scroll updates, tell ScrollTrigger to update too
    locoScroll.on("scroll", ScrollTrigger.update);

    // tell ScrollTrigger to use these proxy methods for the "#main" element
    ScrollTrigger.scrollerProxy("#main", {
        scrollTop(value) {
            return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
            return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
        },
        // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
        pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
    });

    // AFTER setting up the proxy, create your animations
    gsap.to('.nav-part1 img', {
        transform: 'translateY(-100%)',
        scrollTrigger: {
            trigger: '#page-1',
            scroller: '#main',
            start: 'top 0',
            end: 'top -5%',
            scrub: true
        }
    });

    gsap.to('.nav-part2 .links', {
        transform: 'translateY(-100%)',
        opacity: 0,
        scrollTrigger: {
            trigger: '#page-1',
            scroller: '#main',
            start: 'top 0',
            end: 'top -5%',
            scrub: true
        }
    });

    // each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll
    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

    // after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll
    ScrollTrigger.refresh();
}
function imageHover_animation() {
    let img_con = document.querySelector('.img-container')
    let videobtn = document.querySelector('.play-video')
    img_con.addEventListener("mouseenter", function () {
        gsap.to(videobtn, {
            scale: 1,
            opacity: 1
        })
        console.log("mouseenter");
    })

    img_con.addEventListener('mouseleave', function () {
        gsap.to(videobtn, {
            scale: 0,
            opacity: 0
        })
        console.log("mouseleave");
    })

    img_con.addEventListener('mousemove', function (e) {
        gsap.to(videobtn, {
            left: e.x - 80,
            top: e.y - 80
        })
        console.log("mousemove");
    })
}
function loadingh1_animation() {
    gsap.from('#page-1 h1', {
        y: 100,
        opacity: 0,
        delay: 0.5,
        duration: 0.9,
        stagger: 0.3,
    })
    console.log("loadingh1_animation");

}
function loadingimg_animation() {
    gsap.from('#page-1 .img-container', {
        scale: 0.8,
        opacity: 0,
        delay: 1.3,
        duration: 0.3
    })
    console.log("loadingimg_animation");

}
function cursor_animation() {
    let cursor = document.querySelector('#cursor')
    let products = document.querySelectorAll('.product')
    products.forEach(product => {
        product.addEventListener('mouseenter', function () {
            gsap.to(cursor, {
                transform: 'translate(-50%, -50%) scale(1)',
            })
        })


        product.addEventListener('mouseleave', function () {
            gsap.to(cursor, {
                transform: 'translate(-50%, -50%) scale(0)',
            })
        })


        product.addEventListener('mousemove', function (e) {
            gsap.to(cursor, {
                left: e.x - 55,
                top: e.y - 55,
                duration: 0.3
            })
        })
    })
}

const messageLinks = document.querySelectorAll('.message-link');
const messageText = document.querySelector('.message-text');
messageLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        // Remove active class from all links
        messageLinks.forEach(l => l.classList.remove('active'));

        // Add active class to clicked link
        link.classList.add('active');

        // Update the message text
        messageText.textContent = link.querySelector('h1').textContent;
    });
});


loader()
locomotive_animations()
imageHover_animation()
loadingh1_animation()
loadingimg_animation()
cursor_animation()
menu_section()