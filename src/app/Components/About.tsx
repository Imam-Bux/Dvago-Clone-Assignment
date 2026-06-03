"use client";
import React, { useState } from 'react';

export default function AboutSection() {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <section className="w-full max-w-[1240px] mx-auto my-6 md:my-12 px-4 sm:px-6 md:px-8 text-gray-600 leading-relaxed text-xs sm:text-sm md:text-[15px]">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-primary mb-3 md:mb-4 tracking-tight">
                DVAGO - Pakistan’s Best Online Pharmacy & Medical Store
            </h2>

            <p className="mb-3 md:mb-4">
                Our primary goal, being Pakistan’s best and trusted pharmacy and healthcare platform, is to offer the facility of online buying medicines, and health products from different parts of the country without any barriers. Now you don’t need to walk around the supermart or buy medicine by queueing up to vendors again. You can buy your pharmaceuticals, healthcare, and consumer care items online through our user-friendly Website or DVAGO App from the comfort of your home with up to 15% discount and FREE delivery* (on order value above Rs.5000).
            </p>

            {/* Added back the height constraint and overflow-hidden to make the toggle work */}
            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[2000px]' : 'max-h-[140px] md:max-h-[170px]'}`}>
                <p className="mb-3 md:mb-4">
                    Authentic and 100% original medicines are hard to find in Pakistan. There are several unauthorized physical medical stores selling counterfeit healthcare products, risking people&apos;s lives. DVAGO is an authentic online medical store in Pakistan, working under the supervision of qualified and certified pharmacists. We source our items only from valid and verified manufacturing pharmaceutical companies or legitimate distributors.
                </p>

                <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-800 mb-1.5 md:mb-2 tracking-tight">
                    Cold Chain Maintenance Strategy
                </h3>
                <p className="mb-3 md:mb-4">
                    Certain pharmaceuticals and healthcare items lose efficacy when exposed to uncontrolled temperature variants. To guarantee proper storage settings, we strictly follow the rules of Cold Chain Maintenance. Our storage warehouses and temperature-controlled vehicles keep temperature-sensitive medicines safe from damage.
                </p>

                <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-800 mb-1.5 md:mb-2 tracking-tight">
                    Qualified and Certified Pharmacists available at Your Service
                </h3>
                <p className="mb-3 md:mb-4">
                    To make sure you understand the exact instructions, we have qualified and certified pharmacists at our retail outlets. They verify and evaluate your prescriptions before dispensing any medicine.
                </p>

                <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-800 mb-1.5 md:mb-2 tracking-tight">
                    Save Massive with up to 15% Off
                </h3>
                <p className="mb-2">
                    Caring for your health should not stress your wallet. We plan all our structures thinking about your affordability and financial comfort. This is the reason, we are offering up to 15% off on medicines. For your convenience, we offer multiple consumer promotions on non-pharma products, so that you can have reasons to shop from DVAGO.
                </p>
            </div>

            <div className="flex justify-center mt-4 md:mt-6">
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="flex items-center space-x-2 border border-gray-300 bg-white text-primary px-6 py-2 rounded-full shadow-sm text-sm hover:bg-gray-50 transition-colors font-semibold"
                >
                    <span>{isExpanded ? 'Show Less' : 'Show More'}</span>
                    <svg
                        className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                        fill="none" viewBox="0 0 24 24" stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                </button>
            </div>
        </section>
    );
}