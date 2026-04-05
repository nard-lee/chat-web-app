import { useState } from 'react';
import Swal from 'sweetalert2';
import { Link, useNavigate } from 'react-router';
import { Eye, EyeOff } from "react-feather";
import { signupAction } from '../actions/auth.actions';
import { type SignupForm } from '../types/auth';

function Signup() {
    const navigate = useNavigate();

    const [form, setForm] = useState<SignupForm>({
        full_name: '',
        email: '',
        password: '',
    });
    const [loading, setLoading] = useState(false);
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
    const [showPassword, setShowPassword] = useState(false);

    const handleSignup = async () => {
        setLoading(true);
        setFieldErrors({});

        const result = await signupAction(form);

        if (result.success) {
            Swal.fire({
                position: "bottom-end",
                icon: "success",
                title: result?.message,
                showConfirmButton: false,
                timer: 1500,
                toast: true
            });

            navigate('/login');
        } else {
            if (result.errors) {
                const mapped = result.errors.reduce((obj: Record<string, string>, err: { path: string, message: string }) => {
                    obj[err.path] = err.message;
                    return obj;
                }, {});
                setFieldErrors(mapped);
            } else {
                Swal.fire({
                    position: "top-end",
                    icon: "error",
                    title: result.message,
                    toast: true,
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        }

        setLoading(false);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
        setFieldErrors(prev => ({ ...prev, [e.target.name]: '' }));
    };

    return (
        <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">

            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                <img src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500" alt="Your Company" className="mx-auto h-10 w-auto" />
                <h2 className="mt-10 font-poppins text-center text-3xl/9 font-semibold tracking-tight">Create an account</h2>
            </div>

            <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
                <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                    <form className='space-y-3'>

                        {/* Full Name */}
                        <div className='space-y-3'>
                            <label htmlFor="full_name" className="block font-poppins text-sm/6 font-medium text-gray-900">Full name</label>
                            <div className='mt-2'>
                                <input
                                    id="full_name"
                                    name="full_name"
                                    type="text"
                                    placeholder="Full name"
                                    value={form.full_name}
                                    onChange={handleChange}
                                    className={`block font-open-sans w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6
                                        ${fieldErrors.full_name
                                            ? 'outline-red-500 focus:outline-red-500'
                                            : 'outline-gray-300 focus:outline-indigo-600'
                                        }    
                                    `}
                                    disabled={loading}
                                />
                            </div>
                            {fieldErrors.full_name && <p className="text-sm text-red-500">{fieldErrors.full_name}</p>}
                        </div>

                        {/* Email */}
                        <div className='space-y-3'>
                            <label htmlFor="email" className="block font-poppins text-sm/6 font-medium text-gray-900">Email address</label>
                            <div className='mt-2'>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="Email"
                                    value={form.email}
                                    onChange={handleChange}
                                    className={`block font-open-sans w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6
                                        ${fieldErrors.email
                                            ? 'outline-red-500 focus:outline-red-500'
                                            : 'outline-gray-300 focus:outline-indigo-600'
                                        }
                                    `}
                                    disabled={loading}
                                />
                            </div>
                            {fieldErrors.email && <p className="text-sm text-red-500">{fieldErrors.email}</p>}
                        </div>

                        {/* Password */}
                        <div className='space-y-3'>
                            <label htmlFor="password" className="block font-poppins text-sm/6 font-medium text-gray-900">Password</label>
                            <div className='mt-2 relative'>
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Password"
                                    value={form.password}
                                    onChange={handleChange}
                                    className={`block font-open-sans w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6
                                        ${fieldErrors.password
                                            ? 'outline-red-500 focus:outline-red-500'
                                            : 'outline-gray-300 focus:outline-indigo-600'
                                        }    
                                    `}
                                    disabled={loading}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(prev => !prev)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            {fieldErrors.password && <p className="text-sm text-red-500">{fieldErrors.password}</p>}
                        </div>

                        <button
                            type="button"
                            onClick={handleSignup}
                            className={`flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                            disabled={loading}
                        >
                            {loading ? (
                                <div className="flex items-center gap-2">
                                    <span>Loading</span>
                                    <span className="w-4 h-4 border-2 border-gray-300 border-t-indigo-600 rounded-full animate-spin inline-block"></span>
                                </div>
                            ) : 'Sign up'}
                        </button>

                        <div className="text-sm">
                            <span>Already have an account? </span>
                            <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-500">Log in</Link>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}

export default Signup;