import { useState } from 'react';
import Swal from 'sweetalert2';
import { Link } from 'react-router';
import { Eye, EyeOff } from "react-feather";
import { loginAction } from '../actions/auth.actions';
import { type LoginForm } from '../types/auth';

function Login() {

    const [form, setForm] = useState<LoginForm>({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async () => {
        setLoading(true);
        setFieldErrors({});

        const result = await loginAction(form);

        if (result.success) {
            Swal.fire({
                position: "bottom-end",
                icon: "success",
                title: result.message,
                showConfirmButton: false,
                timer: 1500,
                toast: true
            });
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
                <h2 className="mt-10 font-poppins text-center text-3xl/9 font-semibold tracking-tight">Log in to account</h2>
            </div>

            <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
                <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                    <form className='space-y-3'>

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
                                        }`
                                    }
                                    disabled={loading}
                                />
                            </div>
                            {fieldErrors.email && <p className="text-sm text-red-500">{fieldErrors.email}</p>}
                        </div>

                        <div className='space-y-3'>
                            <div className="flex items-center justify-between">
                                <label htmlFor="password" className="block font-poppins text-sm/6 font-medium text-gray-900">Password</label>
                                <a href="#" className="text-sm font-semibold text-indigo-600 hover:text-indigo-500">Forgot password?</a>
                            </div>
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
                                        }`
                                    }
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
                            onClick={handleLogin}
                            className={`flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                            disabled={loading}
                        >
                            {loading ? (
                                <div className="flex items-center gap-2">
                                    <span>Loading</span>
                                    <span className="w-4 h-4 border-2 border-gray-300 border-t-indigo-600 rounded-full animate-spin inline-block"></span>
                                </div>
                            ) : 'Login'}
                        </button>

                        <div className="text-sm">
                            <span>Don't have an account? </span>
                            <Link to="/signup" className="font-semibold text-indigo-600 hover:text-indigo-500">Create</Link>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login;