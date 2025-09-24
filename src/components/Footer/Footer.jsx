import React from 'react';
import footerImg from '../../assets/logo-footer.png'

const Footer = () => {
    return (
        <div className='relative mt-4'>
            <div className='max-w-[1200px] mx-auto mt-4  text-center p-10 bg-gradient-to-bl from-amber-100 via-white to-blue-300 rounded-2xl relative top-20'>
                <h1 className='md:text-3xl font-bold'>Subscribe to our Newsletter</h1>
                <p className='my-3 text-lg text-gray-500 '>Get the latest updates and news right in your inbox!</p>
                <div class="join">
                    <div>
                        <label class="input validator join-item rounded-lg px-14">

                            <input type="email" placeholder="Enter Your Mail" required />
                        </label>

                    </div>
                    <button class="btn ml-2 bg-gradient-to-bl from-yellow-400 via-orange-200 to-purple-400 rounded-lg">Subscribe</button>
                </div>
            </div>

            <div className=''>
                <footer className=' bg-neutral'>
                    <img className='mx-auto pt-25' src={footerImg} alt="" />
                    <div className='footer sm:footer-horizontal text-neutral-content p-10  flex justify-around'>
                        <nav>
                            <h6 class="footer-title">About Us</h6>
                            <p>We are a passionate team <br />dedicated to providing the best <br />services to our customers.</p>

                        </nav>
                        <nav>
                            <h6 class="footer-title">Quick Links</h6>
                            <a class="link link-hover">Home</a>
                            <a class="link link-hover">Services</a>
                            <a class="link link-hover">About</a>
                            <a class="link link-hover">Contact</a>
                        </nav>
                        <nav>
                            <h6 class="footer-title">Subscribe</h6>
                            <a class="link link-hover">Subscribe to our newsletter for the latest updates.</a>
                            <div class="join">
                                <div>
                                    <label class="input  rounded-lg px-7 ">

                                        <input
                                        type="email" className='' placeholder="Enter Your Mail" required />
                                    </label>

                                </div>
                                <button class="btn  bg-gradient-to-bl from-yellow-400 via-orange-200 to-purple-400 rounded-lg">Subscribe</button>
                            </div>
                        </nav>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default Footer;