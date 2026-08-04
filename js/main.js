AOS.init();

new Typed('#typing', {

    strings: [

        'Senior Frontend Developer',

        'HTML5 CSS3, Sass, Bootstrap5',

        'JavaScript, React',

        'Photoshop Expert',

        'UI/UX Designer',

        'Figma, Canva',

    ],

    typeSpeed: 60,

    backSpeed: 40,

    loop: true

});


const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    counter.innerText = "0";

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");
        const c = +counter.innerText;

        const increment = target / 100;

        if (c < target) {

            counter.innerText = `${Math.ceil(c + increment)}`;

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target + "+";

        }

    };

    updateCounter();

});



const filterButtons = document.querySelectorAll(".project-filter button");

const cards = document.querySelectorAll(".filter");

filterButtons.forEach(button => {

    button.onclick = function () {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");

        const filter = this.dataset.filter;

        cards.forEach(card => {

            if (filter === "all") {

                card.style.display = "block";

            }

            else {

                card.style.display =

                    card.classList.contains(filter)

                        ?

                        "block"

                        :

                        "none";

            }

        });

    };

});
