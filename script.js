 gsap.registerPlugin(ScrollTrigger)

const mm = gsap.matchMedia()

mm.add("(min-width: 768px)", () => {

    // HERO

    gsap.fromTo(".titulo", {
        x: -700,
        opacity: 0
    }, {
        x: 0,
        opacity: 1,
        duration: 1.5
    })

    gsap.fromTo(".link", {
        y: -70,
        opacity: 0
    }, {
        y: 0,
        opacity: 1,
        duration: 1
    })

    gsap.fromTo(".header__imagem", {
        x: 1000
    }, {
        x: 0,
        duration: 2
    })


    // TEXTOS

    gsap.fromTo(".escritas", {
        x: -400,
        opacity: 0
    }, {
        x: 0,
        opacity: 1,
        duration: 1,

        scrollTrigger: {
            trigger: ".escritas",
            start: "top 80%"
        }
    })

    gsap.fromTo(".section2", {
        x: -100,
        opacity: 0
    }, {
        x: 0,
        opacity: 1,
        duration: 1,

        scrollTrigger: {
            trigger: ".section2",
            start: "top 80%"
        }
    })

    gsap.fromTo(".section3", {
        x: 150,
        opacity: 0
    }, {
        x: 0,
        opacity: 1,
        duration: 0.8,

        scrollTrigger: {
            trigger: ".section3",
            start: "top 80%"
        }
    })

})


mm.add("(max-width: 767px)", () => {

    // HERO

    gsap.fromTo(".titulo", {
        x: -150,
        opacity: 0
    }, {
        x: 0,
        opacity: 1,
        duration: 0.7
    })

    gsap.fromTo(".link", {
        y: -50,
        opacity: 0
    }, {
        y: 0,
        opacity: 1,
        duration: 0.6
    })

    gsap.fromTo(".header__imagem", {
        x: 300
    }, {
        x: 0,
        duration: 1
    })


    // TEXTOS

    gsap.fromTo(".escritas", {
        x: -100,
        opacity: 0
    }, {
        x: 0,
        opacity: 1,
        duration: 0.7,

        scrollTrigger: {
            trigger: ".escritas",
            start: "top 85%"
        }
    })

    gsap.fromTo(".section2", {
        x: -50,
        opacity: 0
    }, {
        x: 0,
        opacity: 1,
        duration: 0.8,

        scrollTrigger: {
            trigger: ".section2",
            start: "top 85%"
        }
    })

    gsap.fromTo(".section3", {
        x: 80,
        opacity: 0
    }, {
        x: 0,
        opacity: 1,
        duration: 0.7,

        scrollTrigger: {
            trigger: ".section3",
            start: "top 85%"
        }
    })

})