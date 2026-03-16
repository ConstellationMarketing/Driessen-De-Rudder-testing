import React, { useState, useEffect } from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../../components/ui/card";
import { trackingService, TrackingData } from "../../../../lib/trackingService";

export const ContactForm = (): JSX.Element => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [trackingData, setTrackingData] = useState<TrackingData | null>(null);

  useEffect(() => {
    trackingService.initialize();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const tracking = await trackingService.getTrackingData();
      setTrackingData(tracking);

      const submissionData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,

        form_type: 'consultation_request',
        page_title: document.title,
        form_location: 'hero_section',

        visitor_id: tracking.visitor_id,
        session_id: tracking.session_id,
        session_start: tracking.session_start,
        session_count: tracking.session_count,
        is_returning_visitor: tracking.is_returning_visitor,

        first_utm_source: tracking.first_utm_source,
        first_utm_medium: tracking.first_utm_medium,
        first_utm_campaign: tracking.first_utm_campaign,
        first_utm_term: tracking.first_utm_term,
        first_utm_content: tracking.first_utm_content,
        first_gclid: tracking.first_gclid,
        first_fbclid: tracking.first_fbclid,
        first_msclkid: tracking.first_msclkid,
        first_referrer: tracking.first_referrer,
        first_referrer_domain: tracking.first_referrer_domain,
        first_referrer_type: tracking.first_referrer_type,
        first_search_engine: tracking.first_search_engine,
        first_social_platform: tracking.first_social_platform,
        first_landing_page: tracking.first_landing_page,
        first_visit_date: tracking.first_visit_date,
        first_device_type: tracking.first_device_type,
        first_browser: tracking.first_browser,
        first_os: tracking.first_os,

        current_utm_source: tracking.current_utm_source,
        current_utm_medium: tracking.current_utm_medium,
        current_utm_campaign: tracking.current_utm_campaign,
        current_utm_term: tracking.current_utm_term,
        current_utm_content: tracking.current_utm_content,
        current_gclid: tracking.current_gclid,
        current_fbclid: tracking.current_fbclid,
        current_msclkid: tracking.current_msclkid,
        current_referrer: tracking.current_referrer,
        current_referrer_domain: tracking.current_referrer_domain,
        current_referrer_type: tracking.current_referrer_type,
        current_search_engine: tracking.current_search_engine,
        current_social_platform: tracking.current_social_platform,
        current_page_url: tracking.current_page_url,

        traffic_source_category: tracking.traffic_source_category,
        is_paid_traffic: tracking.is_paid_traffic,

        device_type: tracking.device_type,
        browser: tracking.browser,
        os: tracking.os,
        screen_resolution: tracking.screen_resolution,
        viewport_size: tracking.viewport_size,
        timezone: tracking.timezone,
        user_agent: tracking.user_agent,
        timestamp: tracking.timestamp,

        lead_source: tracking.lead_source,
        lead_medium: tracking.lead_medium,
        lead_campaign: tracking.lead_campaign,
        lead_keyword: tracking.lead_keyword,
        lead_content: tracking.lead_content,
        landing_url: tracking.landing_url,
      };

      const BASIN_ENDPOINT = 'YOUR_BASIN_ENDPOINT_HERE';

      const response = await fetch(BASIN_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(submissionData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });

        setTimeout(() => {
          window.location.href = '/thank-you';
        }, 1500);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-md lg:max-w-none bg-black/90 border-[#b89158] border-2 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-white text-center [font-family:'Poppins',Helvetica] font-bold text-lg md:text-xl">
          Free Consultation
        </CardTitle>
        <p className="text-[#cbd5e0] text-center text-xs md:text-sm [font-family:'Roboto',Helvetica] font-light">
          Get expert legal advice today
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
          <div>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-3 md:px-4 py-2 md:py-3 bg-white/10 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-[#b89158] focus:ring-1 focus:ring-[#b89158] [font-family:'Roboto',Helvetica] text-sm md:text-base"
              required
            />
          </div>

          <div>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-3 md:px-4 py-2 md:py-3 bg-white/10 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-[#b89158] focus:ring-1 focus:ring-[#b89158] [font-family:'Roboto',Helvetica] text-sm md:text-base"
              required
            />
          </div>

          <div>
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full px-3 md:px-4 py-2 md:py-3 bg-white/10 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-[#b89158] focus:ring-1 focus:ring-[#b89158] [font-family:'Roboto',Helvetica] text-sm md:text-base"
              required
            />
          </div>

          <div>
            <textarea
              name="message"
              placeholder="Brief description of your case"
              value={formData.message}
              onChange={handleInputChange}
              rows={3}
              className="w-full px-3 md:px-4 py-2 md:py-3 bg-white/10 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-[#b89158] focus:ring-1 focus:ring-[#b89158] resize-none [font-family:'Roboto',Helvetica] text-sm md:text-base"
              required
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#b89158] hover:bg-[#a67d47] text-white font-semibold py-2 md:py-3 px-4 md:px-6 rounded-md transition-colors duration-200 [font-family:'Roboto',Helvetica] text-sm md:text-base"
          >
            {isSubmitting ? 'Submitting...' : 'Get Free Consultation'}
          </Button>

          {submitStatus === 'success' && (
            <div className="text-green-400 text-center text-sm [font-family:'Roboto',Helvetica]">
              Thank you! We'll contact you within 24 hours.
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="text-red-400 text-center text-sm [font-family:'Roboto',Helvetica]">
              Something went wrong. Please try again or call us directly.
            </div>
          )}

          <p className="text-xs md:text-sm text-gray-400 text-center [font-family:'Roboto',Helvetica] font-light">
            Available 24/7 • Confidential • No obligation
          </p>
        </form>
      </CardContent>
    </Card>
  );
};
