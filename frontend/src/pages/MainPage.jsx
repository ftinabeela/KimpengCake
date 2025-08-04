import Navbar from '../components/Navbar.jsx';
import Card from '../components/Card.jsx';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

function MainPage() {
    const slides = [
        './logo.jpg', 
        './menu.jpg', 
        './takoyaki.jpg'
    ];

    return (
        <div className="font-norwester min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-grow mt-5 px-4 md:px-44 xl:px-72 2xl:px-86 mb-12">
                <p className="text-xl lg:text-4xl text-amber-900">Promotions</p>
                <Swiper autoplay={{ delay: 2500, disableOnInteraction: false }} pagination={{ clickable: true }} modules={[Autoplay, Pagination]} 
                className="mySwiper mt-2 rounded-xl w-full max-h-56 lg:max-h-72 shadow-b"> {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <img src={slide} alt="" className="w-full h-full object-cover" />
                    </SwiperSlide>
                    ))}
                </Swiper>
                <p className="text-xl lg:text-4xl text-amber-900 mt-8">Menu</p>
                <Card />
            </div>
            <Footer />
        </div>
    );
}

function Footer() {
    return (
        <div className="flex justify-center items-center w-full h-16 bg-orange-300 shadow-md">
            <p className="text-amber-900">© 2024 KimpengCake. All Rights Reserved.</p>
        </div>
    );
}

export default MainPage;
