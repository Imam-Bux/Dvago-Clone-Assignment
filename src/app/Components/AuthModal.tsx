"use client"
import React, { useState } from 'react'
import Signup from '../Signup/page'
import Login from '../login/page'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTimes } from '@fortawesome/free-solid-svg-icons'

export default function AuthModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [view, setView] = useState<'login' | 'signup'>('login')

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <div className="bg-white p-8 rounded-3xl w-full max-w-md relative shadow-2xl">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-black z-10">
                    <FontAwesomeIcon icon={faTimes} size="lg" />
                </button>

                <div className="flex flex-col items-center justify-center w-full">
                    {view === 'login' ? (
                        <Login onSwitch={() => setView('signup')} onAuthSuccess={onClose} />
                    ) : (
                        <Signup onSwitch={() => setView('login')} onAuthSuccess={onClose} />
                    )}
                </div>
            </div>
        </div>
    )
}