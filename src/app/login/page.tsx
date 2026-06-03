"use client";
import React, { useState } from 'react';
import { supabase } from './../supabase/supabase';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
    email: Yup.string().email('Invalid email').required('Required'),
    password: Yup.string().min(6, 'Min 6 characters required').required('Required')
});

export default function Login({ onSwitch, onAuthSuccess }: { onSwitch: () => void, onAuthSuccess: () => void }) {
    const [isLoading, setIsLoading] = useState(false);
    const [authError, setAuthError] = useState<string | null>(null);

    const formik = useFormik({
        initialValues: { email: '', password: '' },
        validationSchema,
        onSubmit: async (values) => {
            setIsLoading(true);
            setAuthError(null);
            
            const { error } = await supabase.auth.signInWithPassword({
                email: values.email,
                password: values.password,
            });

            if (error) {
                setAuthError(error.message);
                setIsLoading(false);
            } else {
                onAuthSuccess(); 
            }
        }
    });

    return (
        <form className="w-full space-y-4" onSubmit={formik.handleSubmit}>
            <h2 className="text-2xl font-bold text-center">Welcome Back</h2>
            
            {authError && <p className="text-red-600 text-sm text-center bg-red-50 p-2 rounded-lg">{authError}</p>}

            <div className="space-y-1">
                <input 
                    {...formik.getFieldProps('email')} 
                    type="email" 
                    placeholder="Email" 
                    className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all" 
                />
                {formik.touched.email && formik.errors.email && (
                    <p className="text-red-500 text-xs px-2">{formik.errors.email}</p>
                )}
            </div>

            <div className="space-y-1">
                <input 
                    {...formik.getFieldProps('password')} 
                    type="password" 
                    placeholder="Password" 
                    className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all" 
                />
                {formik.touched.password && formik.errors.password && (
                    <p className="text-red-500 text-xs px-2">{formik.errors.password}</p>
                )}
            </div>

            <button 
                disabled={isLoading} 
                className="w-full bg-primary text-white py-3 rounded-xl font-bold transition-opacity disabled:opacity-50 cursor-pointer" 
                type="submit"
            >
                {isLoading ? 'LOGGING IN...' : 'LOGIN'}
            </button>

            <p className="text-center text-sm">
                Don&apos;t have an account? 
                <button type="button" onClick={onSwitch} className="text-primary font-bold ml-1 hover:underline">
                    Sign Up
                </button>
            </p>
        </form>
    );
}