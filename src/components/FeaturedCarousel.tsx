"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const featuredLogos = [
    { name: "Featured.com", url: "https://tamalsen.dev/wp-content/uploads/2024/12/featured.com-logo.svg" },
    { name: "Hostinger", url: "https://tamalsen.dev/wp-content/uploads/2024/12/hostinger-logo.svg" },
    { name: "Upwork", url: "https://tamalsen.dev/wp-content/uploads/2024/12/upwork-logo.svg" },
    { name: "CareerFoundry", url: "https://tamalsen.dev/wp-content/uploads/2024/12/careerfoundry-logo.svg" },
    { name: "FrontendMentor", url: "https://tamalsen.dev/wp-content/uploads/2024/12/frontend-mentor-logo.svg" },
    { name: "WeAreDevelopers", url: "https://tamalsen.dev/wp-content/uploads/2024/12/WeAreDevelopers-logo.svg" },
];

export default function FeaturedCarousel() {
    return (
        <div className="w-full overflow-hidden opacity-70 hover:opacity-100 transition-opacity duration-300">
            <Swiper
                modules={[Autoplay]}
                spaceBetween={30}
                slidesPerView={2}
                breakpoints={{
                    640: { slidesPerView: 3, spaceBetween: 40 },
                    768: { slidesPerView: 4, spaceBetween: 50 },
                    1024: { slidesPerView: 5, spaceBetween: 60 },
                }}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                loop={true}
                className="mySwiper flex justify-center items-center h-16"
            >
                {featuredLogos.map((logo, index) => (
                    <SwiperSlide key={index} className="flex justify-center items-center !h-full">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={logo.url}
                            alt={logo.name}
                            className="max-h-[30px] w-auto object-contain mx-auto"
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
