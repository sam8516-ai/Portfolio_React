import React from 'react'
import './Testimonial.css'
import {Swiper, SwiperSlide} from 'swiper/react'
import image from '../../img/DataVerse.jpeg'
import profilePic1 from '../../img/profile1.jpg'
// import profilePic2 from '../../img/profile2.jpg'
// import profilePic3 from '../../img/profile3.jpg'
// import profilePic4 from '../../img/profile4.jpg'
import {Pagination, Navigation} from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

const Testimonial = () => {
    const clients = [
        {
            images: [image],
            title: "DataVerse",
            review: "Served as a core organizing member for DataVerse Hackathon, contributing to the comprehensive planning and execution of a large-scale technical event focused on innovation and collaborative problem-solving. Worked closely with faculty coordinators and fellow organizers to structure the event flow, manage participant onboarding, and ensure seamless coordination across all phases of the competition "
        },
        // {
        //     images: [profilePic1],
        //     title: "UI/UX Design",
        //     review: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur vitae purus at sapien gravida aliquet. Donec sed turpis euismod, tincidunt neque at, fermentum elit. Integer at velit nec magna facilisis tincidunt."
        // },
        // {
        //     images: [profilePic3, profilePic4, profilePic1, profilePic2],
        //     title: "Mobile App Development",
        //     review: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur vitae purus at sapien gravida aliquet. Donec sed turpis euismod, tincidunt neque at."
        // },
        // {
        //     images: [profilePic4, profilePic1, profilePic2, profilePic3],
        //     title: "Cloud Architecture",
        //     review: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur vitae purus at sapien gravida aliquet. Donec sed turpis euismod."
        // },
    ]

  return (
    <div className="t-wrapper" id="Experience">
        <div className="t-heading">
            <span>My </span>
            <span>Experience</span>
            <div className="blur t-blur1" style={{background: "var(--purple)"}}></div>
            <div className="blur t-blur2" style={{background: "skyblue"}}></div>
        </div>
        
        {/* slider */}
        <Swiper
        modules={[Pagination, Navigation]}
        slidesPerView={1}
        spaceBetween={40}
        loop={true}
        navigation={true}
        pagination={{clickable: true}}
        className="testimonial-slider"
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        >
            {clients.map((client,index)=>{
                return(
                    <SwiperSlide key={index}>
                        <div className="testimonial-main-card">
                            {/* 4 Images in a row */}
                            <div className="testimonial-images">
                                {client.images.map((img, imgIndex) => (
                                    <div key={imgIndex} className="testimonial-image">
                                        <img src={img} alt={`Profile ${imgIndex + 1}`} />
                                    </div>
                                ))}
                            </div>
                            {/* Description Card below the main card */}
                            <div className="testimonial-description-card">
                                <h3>{client.title}</h3>
                                <p>{client.review}</p>
                            </div>
                        </div>
                    </SwiperSlide>
                )
            })}
        </Swiper>
    </div>
  )
}

export default Testimonial
