import emailjs from "emailjs-com"
import {ToastContainer , toast} from "react-toastify"
const ContactMe = () => {
    
    const sendEmail = (e) =>{
        e.preventDefault();
        emailjs.sendForm('service_z2s6t2p' , 'template_upxgxdz' , e.target , '2ZneTtBCy5V0MVjgz')
        .then(result =>{
            if(result.status === 200){
                toast.success("پیام شما با موفقیت ارسال شد.", {position:"top-right" , closeOnClick:true})
            }
        }, (error)=>{console.log(error)})

    }
    return (
        <section className="w-full py-16 px-4 flex justify-center items-center">
            <div className="w-full max-w-md bg-white/5 backdrop-blur-md border border-white/10 rounded-xl shadow-lg p-6">

                {/* Title */}
                <div className="mb-6 text-center">
                    <h2 className="text-xl md:text-2xl font-bold text-textMain">
                        از اینجا می‌تونید به من ایمیل بزنید
                    </h2>
                    <p className="text-sm text-graySoft mt-2">من همیشه منتظر پیام‌هاتون هستم!</p>
                </div>

                {/* Form */}
                <form className="space-y-4" onSubmit={sendEmail}>
                    {/* Name */}
                    <div>
                        <label htmlFor="name" className="block text-sm text-textMain text-right mb-1">
                            نام
                        </label>
                        <input
                            type="text"
                            name="name"
                            placeholder="نام خود را وارد کنید"
                            className="w-full py-2 px-3 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accentBlue"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label htmlFor="email" className="block text-sm text-textMain text-right mb-1">
                            ایمیل
                        </label>
                        <input
                            type="email"
                            name="email"
                            placeholder="ایمیل خود را وارد کنید"
                            className="w-full py-2 px-3 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accentBlue"
                        />
                    </div>

                    {/* Message */}
                    <div>
                        <label htmlFor="message" className="block text-sm text-textMain text-right mb-1">
                            پیام
                        </label>
                        <textarea
                            name="message"
                            placeholder="متن ایمیل خود را وارد کنید"
                            rows="4"
                            className="w-full py-2 px-3 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accentBlue"
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <div className="text-center">
                        <button
                            type="submit"
                            className="bg-accentBlue text-white py-2 px-6 rounded-lg hover:bg-accentBlue/80 transition"
                        >
                            ارسال پیام
                        </button>
                    </div>
                </form>
                <ToastContainer/>
            </div>
        </section>
    );
};

export default ContactMe;
