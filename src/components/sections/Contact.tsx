import React, { useState } from 'react';
import ScrollReveal from '../ui/ScrollReveal';
import { Send, Mail, MapPin } from 'lucide-react';
import { CONTACT_EMAIL, mailtoLink, type ContactMessage } from '@/lib/contact';
import { stateData } from '@/data/stateData';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState<ContactMessage>({
    name: '',
    email: '',
    destination: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = mailtoLink(formState);
  };

  // Group states by region for better organization in the dropdown
  const statesByRegion = stateData.reduce((acc, state) => {
    const region = state.region || 'Other';
    if (!acc[region]) {
      acc[region] = [];
    }
    acc[region].push(state);
    return acc;
  }, {} as Record<string, typeof stateData>);
  
  // Get unique regions
  const regions = Object.keys(statesByRegion).sort();

  return (
    <section id="contact" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-12 rounded-3xl bg-white/40 dark:bg-white/5 backdrop-blur-sm border border-white/50 dark:border-white/20 z-0"></div>
      {/* Background Elements */}
      <div className="absolute top-20 right-0 w-64 h-64 bg-spice-100 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-indigo-100 rounded-full blur-3xl opacity-30"></div>
      
      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="subtitle mb-3">Get In Touch</p>
            <h2 className="section-title after:left-1/2 after:-translate-x-1/2">
              Start Your Journey
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contact Information */}
          <ScrollReveal animation="fade-in-right">
            <div>
              <h3 className="text-2xl font-serif font-medium mb-6">
                Let's Plan Your Perfect Indian Experience
              </h3>
              <p className="text-foreground/70 mb-8 leading-relaxed">
                Whether you're dreaming of a cultural tour, a spiritual retreat, an adventure expedition, 
                or a luxurious getaway, write to us with your questions and ideas.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-spice-50 flex items-center justify-center mr-4 shrink-0">
                    <MapPin className="text-spice-500" size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Our Location</h4>
                    <p className="text-foreground/70">Bennett University, Greater Noida India</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-spice-50 flex items-center justify-center mr-4 shrink-0">
                    <Mail className="text-spice-500" size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Email Us</h4>
                    <a href={`mailto:${CONTACT_EMAIL}`} className="text-foreground/70 hover:underline">{CONTACT_EMAIL}</a>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Contact Form */}
          <ScrollReveal animation="fade-in-left">
            <div className="glass-panel rounded-xl p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-md border border-mystic-200 focus:border-spice-400 focus:ring focus:ring-spice-100 transition-colors text-black"
                      placeholder="Enter your name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-md border border-mystic-200 focus:border-spice-400 focus:ring focus:ring-spice-100 transition-colors text-black"
                      placeholder="Enter your email"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="destination" className="block text-sm font-medium mb-2">
                      Interested Destination
                    </label>
                    <select
                      id="destination"
                      name="destination"
                      value={formState.destination}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-md border border-mystic-200 focus:border-spice-400 focus:ring focus:ring-spice-100 transition-colors text-black"
                    >
                      <option value="">Select destination</option>
                      {regions.map(region => (
                        <optgroup key={region} label={region}>
                          {statesByRegion[region].map(state => (
                            <option key={state.id} value={state.name}>
                              {state.name}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      rows={4}
                      required
                      className="w-full px-4 py-3 rounded-md border border-mystic-200 focus:border-spice-400 focus:ring focus:ring-spice-100 transition-colors text-black"
                      placeholder="Tell us about your travel preferences"
                    ></textarea>
                  </div>
                  
                  <button type="submit" className="w-full btn-primary flex items-center justify-center">
                    Open in your mail app <Send size={16} className="ml-2" />
                  </button>
                </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
