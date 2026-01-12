function timelineOne(){
    var tl = gsap.timeline({
        scrollTrigger:{
            trigger:"#home",
            start:"top top",
            scrub:1,
            // markers:true,
            pin:true,
            end: "bottom -250%"
        }
    })
    tl.to("#centreimg",{
        left:"50%",
        translate:"50%",
        ease:Power1
    },"uu")
    tl.to("#circle #btm img",{
        scale:1,
        rotate:"-180deg",
        duration:1,
        stagger:.1,
        ease:Power1
    },"oo")
    tl.to("#circle #top img",{
        scale:1,
        // rotate:"-180deg",
        duration:1,
        stagger:.1,
        ease:Power1
    },"oo")
    .to("#cimage img",{
        scale:"0",
        duration:2,
        stagger:.1,
        ease:Power1
    },"oo")
    .to("#centreimg h5",{
        opacity:0,
        ease:Power1
    },"oo")
    .to("#circle",{
        scale:.6,
        ease:Power1
    },"oo")
    .to("#gola",{
        top:"50%",
        duration:2.2,
        ease:Power1,
        scale:2
    },"oo")
    .to("#gola",{
        opacity:0,
        duration:1,
        ease:Power1,
    },"pp")
    .to("#overlay>h1#gallery",{
        bottom:"-50%",
        ease:Power1
    },"oo")
    .to("#smcircle",{
        scale:0,
        duration:1.3,
        ease:Power1
    },"pp")
    .to("#circle",{
        scale:0,
        duration:1,
        ease:Power1
    },"pp")
    .to("#overlay>h1#pf",{
        rotate:0,
        bottom:"2%", 
        ease:Power1,
    },"pp")
    .to("#pinkpart",{
        top:0, 
        duration:5,
        ease:Power1,
    },"pp")
    .to("#pinkpart",{
        top:"-90%", 
        duration:3,
        ease:Power1,
    })
}

function timelineTwo(){
    var tl2 = gsap.timeline({
        scrollTrigger:{
            trigger:"#home2",
            scrub:1,
            start:"top top",
            // markers:true,
            end:"bottom -150%",
            pin:true,
        }
    })
    tl2.to(".circle",{
        top:"50%",
        stagger:.1,
        ease: Power1
    })
    tl2.to(".circle",{
        left:"50%",
        stagger:.1,
        ease: Power1
    })
    tl2.to(".circle",{
        scale: 0.7,
        ease: Power1
    })
    tl2.to(".pi",{
        scale: 20,
        stagger:.1,
        ease: Power1
    })
    tl2.to(".pi",{
        background:" linear-gradient(to right,#d5a7b4,#b4aad5) ",
        ease: Power1,
        delay:2
    },"a")
    tl2.to("#htop h1",{
        left:"-150%",
        duration:5,
        ease:Power1
    },"a")
    tl2.to("#hbtm #up",{
        opacity:0,
        ease:Power1,
        duration:2.8
    },"a")
    tl2.to("#hbtm #down",{
        opacity:1,
        ease:Power1,
        delay:2,
        duration:3
    },"a")
} 


timelineOne();
timelineTwo();