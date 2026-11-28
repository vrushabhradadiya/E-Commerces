
import { useState } from 'react'
import { useSelector } from 'react-redux'
import { RiMailLine, RiPhoneLine, RiMapPinLine, RiTimeLine, RiSendPlaneLine } from '@remixicon/react'

const Contact = () => {
    const Mode = useSelector((state) => state.theme.Mode)
    const [FormData, SetFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })

    const HandleChange = (e) => {
        SetFormData({ ...FormData, [e.target.name]: e.target.value })
    }

    const HandleSubmit = (e) => {
        e.preventDefault()
        console.log(FormData)
        alert('Your message has been submitted!')
        SetFormData({ name: '', email: '', subject: '', message: '' })
    }

    const TextColor = Mode === 'dark' ? 'text-white' : 'text-slate-900'
    const SubText = Mode === 'dark' ? 'text-slate-400' : 'text-slate-500'
    const CardBg = Mode === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
    const InputStyle = Mode === 'dark'
        ? 'bg-slate-900 border-slate-600 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-blue-900'
        : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-100'

    return (
        <div className={`w-full px-3 sm:px-4 md:px-8 py-10 transition-colors duration-300 ${Mode === 'dark' ? 'bg-slate-950' : 'bg-slate-50'}`}>
            <div className="text-center mb-12">
                <h1 className={`text-3xl md:text-4xl font-bold mt-3 ${TextColor}`}>Contact Us</h1>
                <p className={`${SubText} mt-3 max-w-xl mx-auto`}>
                    Have questions or need assistance? We're here to help you. Get in touch with our team.
                </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-7 max-w-6xl mx-auto">
                <div className="bg-[#0a6cff] rounded-2xl p-7 text-white">
                    <h2 className="text-2xl font-bold">Let's Talk</h2>
                    <p className="text-blue-100 text-sm mt-3 leading-6">
                        We'd love to hear from you. Reach out to us through any of the following channels.
                    </p>

                    <div className="mt-10 space-y-8">
                        <div className="flex gap-4 items-start">
                            <RiMailLine size={24} />
                            <div>
                                <h3 className="font-semibold">Email Us</h3>
                                <p className="text-blue-100 text-sm mt-1">support@shopease.com</p>
                            </div>
                        </div>
                        <div className="flex gap-4 items-start">
                            <RiPhoneLine size={24} />
                            <div>
                                <h3 className="font-semibold">Call Us</h3>
                                <p className="text-blue-100 text-sm mt-1">+91 98765 43210</p>
                            </div>
                        </div>
                        <div className="flex gap-4 items-start">
                            <RiMapPinLine size={24} />
                            <div>
                                <h3 className="font-semibold">Our Location</h3>
                                <p className="text-blue-100 text-sm mt-1">Surat, Gujarat, India</p>
                            </div>
                        </div>
                        <div className="flex gap-4 items-start">
                            <RiTimeLine size={24} />
                            <div>
                                <h3 className="font-semibold">Working Hours</h3>
                                <p className="text-blue-100 text-sm mt-1">Monday - Saturday</p>
                                <p className="text-blue-100 text-sm">9:00 AM - 6:00 PM</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={`lg:col-span-2 border rounded-2xl p-6 md:p-9 shadow-sm transition-colors duration-300 ${CardBg}`}>
                    <h2 className={`text-2xl font-bold ${TextColor}`}>Send Us a Message</h2>
                    <p className={`${SubText} text-sm mt-2 mb-7`}>Fill out the form below and we'll get back to you.</p>

                    <form onSubmit={HandleSubmit} className="space-y-5">
                        <div className="grid sm:grid-cols-2 gap-5">
                            <div>
                                <label className={`block text-sm font-semibold mb-2 ${Mode === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>Your Name</label>
                                <input type="text" name="name" value={FormData.name} onChange={HandleChange} placeholder="Enter your name" required
                                    className={`w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 transition-colors ${InputStyle}`} />
                            </div>
                            <div>
                                <label className={`block text-sm font-semibold mb-2 ${Mode === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>Email Address</label>
                                <input type="email" name="email" value={FormData.email} onChange={HandleChange} placeholder="Enter your email" required
                                    className={`w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 transition-colors ${InputStyle}`} />
                            </div>
                        </div>

                        <div>
                            <label className={`block text-sm font-semibold mb-2 ${Mode === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>Subject</label>
                            <input type="text" name="subject" value={FormData.subject} onChange={HandleChange} placeholder="What is your message about?" required
                                className={`w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 transition-colors ${InputStyle}`} />
                        </div>

                        <div>
                            <label className={`block text-sm font-semibold mb-2 ${Mode === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>Your Message</label>
                            <textarea name="message" value={FormData.message} onChange={HandleChange} rows="5" placeholder="Write your message here..." required
                                className={`w-full rounded-lg border px-4 py-3 outline-none resize-none focus:ring-2 transition-colors ${InputStyle}`} />
                        </div>

                        <button type="submit" className="flex items-center justify-center gap-2 bg-[#0a6cff] hover:bg-blue-700 text-white font-semibold px-7 py-3 rounded-lg transition-colors">
                            Send Message <RiSendPlaneLine size={19} />
                        </button>
                    </form>
                </div>
            </div>

            <div className="max-w-6xl mx-auto mt-16 text-center">
                <h2 className={`text-2xl font-bold ${TextColor}`}>Frequently Asked Questions</h2>
                <p className={`${SubText} mt-2 mb-8`}>Quick answers to common questions.</p>
                <div className="grid md:grid-cols-3 gap-5 text-left">
                    {[
                        ['How can I track my order?', 'You can track your order from the My Orders section.'],
                        ['What is your return policy?', 'You can request a return according to our return policy.'],
                        ['How can I contact support?', 'You can contact our support team through email or phone.']
                    ].map(([question, answer], index) => (
                        <div key={index} className={`border rounded-xl p-5 transition-colors ${CardBg}`}>
                            <h3 className={`font-bold ${Mode === 'dark' ? 'text-slate-200' : 'text-slate-800'}`}>{question}</h3>
                            <p className={`${SubText} text-sm mt-2 leading-6`}>{answer}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Contact
