"use client"
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function Footer() {
    return (
        <footer className="w-full bg-primary text-white pt-10 pb-12 sm:pt-12 sm:pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                
                <div className="flex flex-col space-y-4">
                    <div className="relative w-40 h-12">
                        <Image 
                            src="https://www.dvago.pk/assets/dvago-white-logo.svg"
                            alt="DVAGO Pharmacy Logo"
                            fill
                            className="object-contain object-left"
                            priority
                        />
                    </div>
                    <p className="text-sm opacity-90 max-w-xs leading-relaxed">
                        Pakistan&apos;s most trusted pharmacy chain delivering nationwide
                    </p>
                    <div className="pt-2">
                        <h4 className="text-sm font-bold uppercase tracking-wider mb-3">Follow us</h4>
                        <div className="flex items-center space-x-4">
                            <a href="#" className="hover:opacity-75 transition" aria-label="Facebook">
                                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                    <path d="M9 8H7v3h2v9h3v-9h3l.5-3H12V6c0-.88.39-1 1-1h2V2h-3c-2.5 0-4 1.5-4 4v2z"/>
                                </svg>
                            </a>
                            <a href="#" className="hover:opacity-75 transition" aria-label="Twitter">
                                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                                </svg>
                            </a>
                            <a href="#" className="hover:opacity-75 transition" aria-label="Instagram">
                                <svg className="w-5 h-5 stroke-current fill-none stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                                </svg>
                            </a>
                            <a href="#" className="hover:opacity-75 transition" aria-label="YouTube">
                                <svg className="w-5 h-5 fill-current" viewBox="0 0 16 16">
                                    <path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.05-.075 1.964l-.01.104-.022.26-.008.104c-.048.52-.119 1.023-.22 1.402a2.007 2.007 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.007 2.007 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31.4 31.4 0 0 1 0 7.58v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.007 2.007 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A99.636 99.636 0 0 1 7.858 2h.193zM6.4 5.209v4.818l4.157-2.408L6.4 5.209z"/>
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Categories</h3>
                    <ul className="space-y-2 text-sm opacity-90">
                        <li><Link href="#" className="hover:underline">Medicine</Link></li>
                        <li><Link href="#" className="hover:underline">A to Z Medicine</Link></li>
                        <li><Link href="#" className="hover:underline">Baby & Mother Care</Link></li>
                        <li><Link href="#" className="hover:underline">Nutrition & Supplements</Link></li>
                        <li><Link href="#" className="hover:underline">Food & Beverage</Link></li>
                        <li><Link href="#" className="hover:underline">Devices & Appliances</Link></li>
                        <li><Link href="#" className="hover:underline">Personal Care</Link></li>
                        <li><Link href="#" className="hover:underline">OTC And Health Need</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Navigate</h3>
                    <ul className="space-y-2 text-sm opacity-90">
                        <li><Link href="#" className="hover:underline">Feedback</Link></li>
                        <li><Link href="#" className="hover:underline">Instant Order</Link></li>
                        <li><Link href="#" className="hover:underline">Deals</Link></li>
                        <li><Link href="#" className="hover:underline">Stores</Link></li>
                        <li><Link href="#" className="hover:underline">Brands</Link></li>
                        <li><Link href="#" className="hover:underline">Blogs</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Support</h3>
                    <ul className="space-y-2 text-sm opacity-90">
                        <li><Link href="#" className="hover:underline">FAQs</Link></li>
                        <li><Link href="#" className="hover:underline">Terms Of Service</Link></li>
                        <li><Link href="#" className="hover:underline">Shipping Policy</Link></li>
                        <li><Link href="#" className="hover:underline">Return Policy</Link></li>
                        <li><Link href="#" className="hover:underline">Refund Policy</Link></li>
                        <li><Link href="#" className="hover:underline">Privacy Policy</Link></li>
                        <li><Link href="#" className="hover:underline">Careers</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Contact Us</h3>
                    <div className="space-y-3 text-sm opacity-90 leading-relaxed">
                        <p>
                            1st Floor, Plot No. 1 Shaheed-e-Millat Road, Modern Society MCHS, Karachi, Sindh 75100, Pakistan
                        </p>
                        <p className="pt-1">
                            <span className="font-bold block text-xs uppercase text-gray-300">Phone:</span>
                            <a href="tel:021111138246" className="hover:underline">(021) 11 11 DVAGO (38246)</a>
                        </p>
                        <p>
                            <span className="font-bold block text-xs uppercase text-gray-300">Email:</span>
                            <a href="mailto:feedback@dvago.pk" className="hover:underline">feedback@dvago.pk</a>
                        </p>
                    </div>
                </div>

            </div>
        </footer>
    )
}