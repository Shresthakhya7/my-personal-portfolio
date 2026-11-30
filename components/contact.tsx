"use client";

import { useRef, useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import emailjs from "@emailjs/browser";
import ReCAPTCHA from "react-google-recaptcha";
import { toast } from "sonner";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter valid email address"),
  number: z
    .string()
    .min(8, "Number must be at least 8 digits")
    .max(15, "Number too long")
    .regex(/^[0-9]+$/, "Only digits allowed"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormType = z.infer<typeof contactSchema>;

export default function Contact() {
  const recaptchaRef = useRef<ReCAPTCHA | null>(null);
  const [verified, setVerified] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<ContactFormType>({
    resolver: zodResolver(contactSchema),
  });
  const watchAllFields = watch();

  const allFieldsFilled = Object.values(watchAllFields).every(
    (val) => val && val.toString().trim() !== ""
  );

  const onSubmit = async (data: ContactFormType) => {
    if (!verified) {
      toast.error("Please verify that you are human!");
      return;
    }

    const loadingToast = toast.loading("Sending message...");

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAIL_SERVICE!,
        process.env.NEXT_PUBLIC_EMAIL_TEMPLATE!,
        data,
        process.env.NEXT_PUBLIC_EMAIL_KEY!
      );

      toast.dismiss(loadingToast);
      toast.success("Message sent successfully!");

      reset();
      recaptchaRef.current?.reset();
      setVerified(false);
    } catch (error) {
      toast.dismiss(loadingToast);
      toast.error("Failed to send message. Please try again.");
    }
  };

  return (

    <section
      id="contact"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <div className="text-center mb-8 sm:mb-10 lg:mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3">
            Get In Touch
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground">
            Let's discuss your next project
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 mb-10 sm:mb-12 lg:mb-14">
          <a
            href="mailto:shresthakhya7@gmail.com"
            className="group block min-w-0 hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="h-full p-4 sm:p-5 lg:p-6 rounded-xl bg-primary/10 border border-cyan-500/20 hover:border-cyan-500/50 hover:bg-primary/20 transition-all duration-300">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center mb-3 sm:mb-4">
                <Mail className="text-cyan-400" size={22} />
              </div>
              <h3 className="text-base sm:text-lg font-bold mb-2">Email</h3>
              <p className="text-sm sm:text-base text-muted-foreground break-all">
                shresthakhya7@gmail.com
              </p>
            </div>
          </a>

          <a
            href="tel:+9779866316333"
            className="group block min-w-0 hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="h-full p-4 sm:p-5 lg:p-6 rounded-xl bg-primary/10 border border-cyan-500/20 hover:border-cyan-500/50 hover:bg-primary/20 transition-all duration-300">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center mb-3 sm:mb-4">
                <Phone className="text-cyan-400" size={22} />
              </div>
              <h3 className="text-base sm:text-lg font-bold mb-2">Phone</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                +977 9866316333
              </p>
            </div>
          </a>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Madhyapur+Thimi+Bhaktapur"
            target="_blank"
            rel="noopener noreferrer"
            className="group block min-w-0 sm:col-span-2 lg:col-span-1 hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="h-full p-4 sm:p-5 lg:p-6 rounded-xl bg-primary/10 border border-cyan-500/20 hover:border-cyan-500/50 hover:bg-primary/20 transition-all duration-300">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center mb-3 sm:mb-4">
                <MapPin className="text-cyan-400" size={22} />
              </div>
              <h3 className="text-base sm:text-lg font-bold mb-2">Location</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Madhyapur Thimi, Bhaktapur
              </p>
            </div>
          </a>
        </div>

        <div className="w-full max-w-2xl mx-auto">
          <div className="p-4 sm:p-6 md:p-8 lg:p-10 rounded-xl bg-primary/10 border border-cyan-500/20">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4 sm:space-y-5 lg:space-y-6"
            >

              <div>
                <label className="block text-sm font-medium mb-2">
                  Name
                </label>
                <input
                  {...register("name")}
                  placeholder="Your name"
                  className="w-full min-w-0 px-3 sm:px-4 py-3 text-sm sm:text-base rounded-lg bg-background border border-cyan-500/20 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-colors"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm pt-2">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  {...register("email")}
                  placeholder="Your email"
                  className="w-full min-w-0 px-3 sm:px-4 py-3 text-sm sm:text-base rounded-lg bg-background border border-cyan-500/20 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-colors"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm pt-2">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  {...register("number")}
                  placeholder="Your phone number"
                  className="w-full min-w-0 px-3 sm:px-4 py-3 text-sm sm:text-base rounded-lg bg-background border border-cyan-500/20 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-colors"
                />
                {errors.number && (
                  <p className="text-red-500 text-sm pt-2">
                    {errors.number.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  {...register("message")}
                  placeholder="Your message"
                  className="w-full min-w-0 px-3 sm:px-4 py-3 text-sm sm:text-base rounded-lg bg-background border border-cyan-500/20 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 resize-y min-h-32 transition-colors"
                />
                {errors.message && (
                  <p className="text-red-500 text-sm pt-2">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {allFieldsFilled && (
                <div className="w-full overflow-x-auto">
                  <ReCAPTCHA
                    ref={recaptchaRef}
                    sitekey={process.env.NEXT_PUBLIC_ReCAPTCHA_SITE_KEY!}
                    onChange={() => setVerified(true)}
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full px-5 py-3 sm:py-3.5 text-sm sm:text-base bg-cyan-500 text-black font-semibold rounded-lg hover:bg-cyan-400 active:scale-[0.99] transition-all duration-200 cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>

  );
}