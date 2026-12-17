import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import { LiveAnimatedRoad } from '../common/LiveAnimatedRoad';

export const ContactView: React.FC = () => {
  const { showToast, addLead } = useApp();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !message) {
      showToast('Please fill in your name, email, and message.', 'error');
      return;
    }

    try {
      setIsSubmitting(true);
      await addLead({
        name: fullName,
        email,
        phone: phone || '+91 98765 00000',
        source: 'Website',
        status: 'New',
        notes: `Inquiry Subject: ${subject || 'General Inquiry'}\nMessage: ${message}`
      });

      setSubmitted(true);
      showToast('Message sent! Our customer experience team will respond shortly.', 'success');
    } catch (err) {
      showToast('Failed to send message. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative isolate w-full bg-[#080808] road-perspective-bg py-16 px-4 sm:px-6 lg:px-8 min-h-[85vh] overflow-hidden">
      {/* 3D Animated Road Background Flow */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden" aria-hidden="true">
        <div className="w-full max-w-6xl h-full min-h-[800px]">
          <LiveAnimatedRoad variant="hero" speed="cruising" className="w-full h-full" opacity={0.85} />
        </div>
        {/* Top ambient horizon glow */}
        <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#080808] via-[#080808]/40 to-transparent pointer-events-none" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 inset-x-0 h-36 bg-gradient-to-t from-[#080808] via-[#080808]/70 to-transparent pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-left mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] font-bold tracking-wider uppercase mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>Get in Touch</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
            Contact Us
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400">
            Visit our Gurugram flagship showroom or connect with our customer consultants.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Info Cards & Map */}
          <div className="lg:col-span-5 space-y-4">
            {/* Phone */}
            <div className="glass-card rounded-2xl p-4 border border-white/5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-neutral-400 font-medium">Phone & WhatsApp</div>
                <div className="text-xs sm:text-sm font-semibold text-white">+91 98765 43210 / +91 (124) 456-7890</div>
              </div>
            </div>

            {/* Email */}
            <div className="glass-card rounded-2xl p-4 border border-white/5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-neutral-400 font-medium">Email</div>
                <div className="text-xs sm:text-sm font-semibold text-white">contact@booktodrive.in</div>
              </div>
            </div>

            {/* Location */}
            <div className="glass-card rounded-2xl p-4 border border-white/5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-neutral-400 font-medium">Showroom Location</div>
                <div className="text-xs sm:text-sm font-semibold text-white">Plot 42, Sector 18, Udyog Vihar, Gurugram, Delhi NCR - 122015</div>
              </div>
            </div>

            {/* Hours */}
            <div className="glass-card rounded-2xl p-4 border border-white/5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-neutral-400 font-medium">Showroom Timings</div>
                <div className="text-xs sm:text-sm font-semibold text-white">Mon-Sat: 9:30 AM - 8:00 PM | Sun: 10:00 AM - 6:00 PM</div>
              </div>
            </div>

            {/* Map Preview Card */}
            <div className="glass-card rounded-2xl p-2 border border-white/5 overflow-hidden h-44 relative">
              <iframe
                title="Dealership Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d105822.42777161726!2d-118.42398485!3d34.02073045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c75ddc27da13%3A0xe22fdf6f254608f4!2sLos%20Angeles%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                className="w-full h-full rounded-xl filter grayscale contrast-125 opacity-70"
                style={{ border: 0 }}
                loading="lazy"
              />
              <div className="absolute inset-0 pointer-events-none bg-red-900/10 mix-blend-color"></div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-[#121212] rounded-2xl p-6 sm:p-8 border border-white/15 shadow-2xl shadow-black/90">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white">Message Sent!</h3>
                <p className="text-xs text-neutral-400 max-w-md mx-auto">
                  Thank you, {fullName}. Our dealership team has received your message and will reach out to {email} within 1 business hour.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFullName('');
                    setEmail('');
                    setPhone('');
                    setSubject('');
                    setMessage('');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-semibold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                {/* Full Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                      Phone
                    </label>
                    <input
                      type="tel"
                      placeholder="(555) 123-4567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-500"
                    required
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="How can we help?"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-500"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us more about what you're looking for..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-500 resize-none"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-2 py-3.5 px-6 rounded-xl bg-[#E53E3E] hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-red-900/40 transition-all cursor-pointer disabled:opacity-50"
                >
                  <span>{isSubmitting ? 'Sending Message...' : 'Send Message 🚀'}</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
