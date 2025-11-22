import videoBg from '../assets/images/about-bg.jpg';
import vedeoLink from '../assets/icons/section_vedeo.mp4';

export const featuresData = {
    backgroundImage: videoBg,
    tag: "How We Work",
    titleTop: "See the",
    titleBottom: "love in action",
    description: "Watch our groomers work their magic! From gentle brushing to precision cuts, every moment is filled with care and expertise. Your pet’s happiness is our priority.",
    video: {
        // source: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", // Example
        source: vedeoLink,
        fallbackText: "Your browser does not support the video tag."
    },
    videoThumbnail: "work.jpg",
};
