// const HeroSectionData = {
//     title:{
//         firstLine:"Treat your pet",
//         secondLine:"to a luxurious",
//         thirdLine:"grooming",
//         fourthLine:"experience",
//     },
//     description:"Luxury pet grooming tailored to pamper your furry companion with care, style, and comfort."
// }

// export default HeroSectionData



const Data = {
    // -----------------------------
    // HERO SECTION
    // -----------------------------
    hero: {
        titleTop: "Treat your pet",
        titleMiddle: "to a luxurious",
        titleBottom: "grooming experience",
        description:
            "Luxury pet grooming tailored to pamper your furry companion with care, style, and comfort.",
        primaryButton: "Book Appointment",
        stats: {
            happyPets: "+456 Happy Pets",
        },
        heroImage: "hero.jpg", // replace with actual image
    },

    // -----------------------------
    // ABOUT SECTION
    // -----------------------------
    about: {
        tag: "About Us",
        title: "Groomify pet grooming salon",
        description:
            "For over 12 years, we’ve been dedicated to making pets look fabulous and feel loved. Because to us, your pet isn’t just a client – they’re family.",
        stats: [
            { value: "12+", label: "Years experience" },
            { value: "456+", label: "Pampered pets" },
            { value: "100%", label: "Positive reviews" },
            { value: "1899L+", label: "Of shampoo used" },
        ],
    },

    // -----------------------------
    // FEATURED TESTIMONIAL
    // -----------------------------
    featuredTestimonial: {
        text:
            "Jackie used to hate grooming, but ever since we found your salon, she can’t wait for her spa days! The team is so patient and loving - they’ve completely changed her experience. Now she struts out like a little diva every time!",
        author: "Naila Porter",
        pet: "Jackie’s Owner",
    },

    // -----------------------------
    // HOW WE WORK SECTION
    // -----------------------------
    howWeWork: {
        titleTop: "See the",
        titleBottom: "love in action",
        description:
            "Watch our groomers work their magic! From gentle brushing to precision cuts, every moment is filled with care and expertise. Your pet’s happiness is our priority.",
        videoThumbnail: "work.jpg", // replace with actual image
    },

    // -----------------------------
    // PACKAGES
    // -----------------------------
    packages: {
        sectionTitle: "Tailored packages for every pet",
        cards: [
            {
                title: "The Essential Elegance",
                features: [
                    "Gentle bath pet-safe shampoo",
                    "Nail trimming & filing",
                    "Ear cleaning",
                    "Paw pad moisturizing",
                    "Fluff dry & brush-out",
                    "Complimentary bowtie or floral collar",
                ],
                button: "Book Now",
                image: "../assets/images/pet-1.png"
            },
            {
                title: "The Signature Spa Day",
                features: [
                    "Gentle bath pet-safe shampoo",
                    "Nail trimming & filing",
                    "Ear cleaning",
                    "Paw pad moisturizing",
                    "Fluff dry & brush-out",
                    "Complimentary bowtie or floral collar",
                ], // Add when needed
                image: "../../assets/images/pet-1.png"
            },
            {
                title: "The Royal Retreat",
                features: [
                    "Gentle bath pet-safe shampoo",
                    "Nail trimming & filing",
                    "Ear cleaning",
                    "Paw pad moisturizing",
                    "Fluff dry & brush-out",
                    "Complimentary bowtie or floral collar",
                ], // Add when needed
                image: "../../assets/images/pet-1.png"
            },
        ],
    },

    // -----------------------------
    // À LA CARTE SERVICES
    // -----------------------------
    aLaCarte: {
        title: "Customize your pet’s perfect day",
        items: [
            {
                title: "Blueberry Facial",
                description:
                    "A gentle cleanse designed to brighten, soothe, and refresh your pet’s face, getting rid of tear stains.",
            },
            {
                title: "Pawdicure Plus",
                description:
                    "A complete paw treatment with a nail trim, gentle filing, and a soothing paw massage for ultimate comfort.",
            },
            {
                title: "Teeth Brushing",
                description:
                    "Freshen up your pet’s breath and maintain oral health with a thorough minty clean and gentle brushing.",
            },
            {
                title: "De-Shedding",
                description:
                    "Minimize loose fur and reduce shedding with a deep brush-out and specialized de-shedding tools.",
            },
            {
                title: "Fur Conditioning",
                description:
                    "Hydrate, soften, and restore shine to your pet’s coat with a nourishing deep-conditioning treatment.",
            },
            {
                title: "Ear Cleaning",
                description:
                    "Gently and thoroughly remove dirt and wax buildup to keep your pet’s ears clean, fresh, and irritation-free.",
            },
        ],
        button: "Book Appointment",
    },

    // -----------------------------
    // TRANSFORMATIONS (GALLERY)
    // -----------------------------
    transformations: {
        titleTop: "Smiles, styles,",
        titleBottom: "and happy tails",
        description:
            "Take a peek at some of our recent transformations. From fluffy pups to sleek kitties, every pet leaves looking like a star.",
        images: [
            "t1.jpg",
            "t2.jpg",
            "t3.jpg",
            "t4.jpg",
            "t5.jpg",
            "t6.jpg",
            "t7.jpg",
            "t8.jpg",
            "t9.jpg",
        ],
    },

    // -----------------------------
    // TESTIMONIALS LIST
    // -----------------------------
    testimonials: [
        {
            text:
                "Max has been going to Groomify Salon for years, and they always make him feel special. He comes home smelling amazing and looking like a superstar. We wouldn’t go anywhere else!",
            author: "Laura",
            pet: "Max’s Owner",
        },
        {
            text:
                "Daisy has arthritis, and the groomers at Groomify Salon are so gentle with her. They even take breaks to let her rest. I’m so grateful for their care.",
            author: "Chris",
            pet: "Daisy’s Owner",
        },
        {
            text:
                "Groomify Salon is amazing! Buddy came out wagging his tail like never before. So much love and patience—thank you!",
            author: "Megan",
            pet: "Buddy’s Owner",
        },
        {
            text:
                "Snowball looked like a fluffy cloud of perfection after her grooming. The team treated her like royalty. I’m so happy I found Groomify Salon!",
            author: "Daniel",
            pet: "Snowball’s Owner",
        },
        {
            text:
                "Milo’s first grooming was perfect! The team was so sweet, and he came out looking adorable. Highly recommend Groomify Salon!",
            author: "Sophia",
            pet: "Milo’s Owner",
        },
        {
            text:
                "Whiskers is usually a nightmare at the groomer, but Groomify Salon worked miracles. He came out looking handsome and wasn’t stressed at all. Thank you for making my grumpy boy so happy!",
            author: "Ethan",
            pet: "Whiskers’ Owner",
        },
    ],

    // -----------------------------
    // FAQs
    // -----------------------------
    faqs: [
        {
            question: "How long does a grooming session take?",
            answer:
                "It depends on the package and your pet’s needs, but most sessions take 1.5–3 hours.",
        },
        {
            question: "Do you groom cats as well as dogs?",
            answer: "Absolutely! We love pampering both cats and dogs.",
        },
        {
            question: "What if my pet is nervous or anxious?",
            answer:
                "Our groomers are trained to handle nervous pets with patience and care. Let us know, and we’ll take extra time to make them comfortable.",
        },
        {
            question: "Can I stay with my pet during grooming?",
            answer:
                "For safety and to keep your pet focused, we recommend waiting in our cozy lounge area.",
        },
        {
            question: "How often should I groom my pet?",
            answer:
                "It depends on their breed and coat type, but most pets benefit from grooming every 4–6 weeks.",
        },
    ],

    // -----------------------------
    // CONTACT SECTION
    // -----------------------------
    contact: {
        title: "How to get in touch with us",
        subtitle: "Have a question? We're always here to help.",
        options: [
            {
                title: "Book online",
                description: "Choose your date and book online now.",
                button: "Book Now",
            },
            {
                title: "Call us",
                description: "Speak to us over the phone.",
                button: "Call Us",
            },
            {
                title: "Visit us",
                description: "Monday to Friday 8am - 5pm",
                button: "Get Directions",
            },
        ],
    },

    // -----------------------------
    // FOOTER
    // -----------------------------
    footer: {
        brand: "Groomify",
        builtWith: "Built in Framer",
        by: "Justyna",
        copyright: "© 2025 All rights reserved.",
        links: ["Privacy Policy", "Salon Policies", "Free Remix"],
    },
};

export default Data;
