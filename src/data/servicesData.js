import pet1 from "../assets/images/pet-1.png";
import icon1 from "../assets/icons/facial-mask.png";
import icon2 from "../assets/icons/scissors.png";
import icon3 from "../assets/icons/tooth-brush.png";
import icon4 from "../assets/icons/pet-care.png";
import icon5 from "../assets/icons/medical.png";
import icon6 from "../assets/icons/ear-cleaning.png";

export const servicesData = {
    packages: {
        titleTop: "Tailored packages",
        titleBottom: "for every pet",
        subtitle: "Whether your pet needs a quick refresh or a full spa day, we've got the perfect package to suit their needs.",
        cards: [
            {
                title: "The Essential Elegance",
                price: "80",
                features: [
                    "Gentle bath pet-safe shampoo",
                    "Nail trimming & filing",
                    "Ear cleaning",
                    "Paw pad moisturizing",
                    "Fluff dry & brush-out",
                    "Complimentary bowtie or floral collar",
                ],
                buttonText: "Book Now",
                image: pet1
            },
            {
                title: "The Signature Spa Day",
                price: "120",
                features: [
                    "Gentle bath pet-safe shampoo",
                    "Nail trimming & filing",
                    "Ear cleaning",
                    "Paw pad moisturizing",
                    "Fluff dry & brush-out",
                    "Complimentary bowtie or floral collar",
                ],
                buttonText: "Book Now",
                image: 'https://framerusercontent.com/images/GzQhwrOQUtIqCV1FyMko0840RB4.jpg?scale-down-to=1024'
            },
            {
                title: "The Royal Retreat",
                price: "150",
                features: [
                    "Gentle bath pet-safe shampoo",
                    "Nail trimming & filing",
                    "Ear cleaning",
                    "Paw pad moisturizing",
                    "Fluff dry & brush-out",
                    "Complimentary bowtie or floral collar",
                ],
                buttonText: "Book Now",
                image: 'https://framerusercontent.com/images/blQ27FWsd4KU1zsFee7hMfbNNs.jpg?scale-down-to=512'
            },
        ],
    },
    aLaCarte: {
        tag: "À la Carte Services",
        titleTop: "Customize",
        anotherTitleTop: "your",
        titleBottom: "pet's perfect day",
        subtitle: "Need something specific? Pick and choose from our à la carte services to create a grooming experience tailored just for your pet.",
        items: [
            {
                id: 1,
                title: "Blueberry Facial",
                price: "$15",
                description: "A gentle cleanse designed to brighten, soothe, and refresh your pet's face, getting rid of tear stains.",
                icon: icon1
            },
            {
                id: 2,
                title: "De-Shedding",
                price: "$25",
                description: "Minimize loose fur and reduce shedding with a deep brush-out and specialized de-shedding tools.",
                icon: icon2
            },
            {
                id: 3,
                title: "Pawdicure Plus",
                price: "$20",
                description: "A complete paw treatment with a nail trim, gentle filing, and a soothing paw massage for ultimate comfort.",
                icon: icon3
            },
            {
                id: 4,
                title: "Fur Conditioning",
                price: "$18",
                description: "Hydrate, soften, and restore shine to your pet's coat with a nourishing deep-conditioning treatment.",
                icon: icon4
            },
            {
                id: 5,
                title: "Teeth Brushing",
                price: "$10",
                description: "Freshen up your pet's breath and maintain oral health with a thorough minty clean and gentle brushing.",
                icon: icon5
            },
            {
                id: 6,
                title: "Ear Cleaning",
                price: "$12",
                description: "Gently and thoroughly remove dirt and wax buildup to keep your pet's ears clean, fresh, and irritation-free.",
                icon: icon6
            }
        ],
        buttonText: "Book Appointment"
    }
};
