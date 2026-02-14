import React from 'react';
import { Shield, FileText, Info, AlertCircle } from 'lucide-react';
import { PageView } from '../types';

interface InfoPageProps {
  type: PageView;
}

export const InfoPage: React.FC<InfoPageProps> = ({ type }) => {
  const content = {
    disclaimer: {
      title: 'Disclaimer',
      icon: <AlertCircle className="w-12 h-12 text-yellow-500 mb-4" />,
      text: (
        <>
          <p className="mb-4">
            TikSave Pro is not affiliated, associated, authorized, endorsed by, or in any way officially connected with TikTok, ByteDance, or any of their subsidiaries or its affiliates.
          </p>
          <p className="mb-4">
            We do not host any videos or content on our servers. All videos are delivered directly from TikTok's CDN servers. The "TikSave Pro" service is provided "as is" and intended for personal use only.
          </p>
          <p>
            You are responsible for ensuring that you have the right to download and use the content in accordance with TikTok's terms of service and copyright laws.
          </p>
        </>
      )
    },
    privacy: {
      title: 'Privacy Policy',
      icon: <Shield className="w-12 h-12 text-green-500 mb-4" />,
      text: (
        <>
          <p className="mb-4">
            At TikSave Pro, we prioritize your privacy. We do not collect or store any personal data from our users.
          </p>
          <p className="mb-4">
            <strong>Log Data:</strong> We do not log the videos you download. Your download history is not tracked or stored by us.
          </p>
          <p>
            <strong>Cookies:</strong> We may use necessary cookies to ensure the website functions correctly, but we do not use cookies for tracking or advertising purposes.
          </p>
        </>
      )
    },
    terms: {
      title: 'Terms of Service',
      icon: <FileText className="w-12 h-12 text-blue-500 mb-4" />,
      text: (
        <>
          <p className="mb-4">
            By using TikSave Pro, you agree to these Terms of Service. If you do not agree, please do not use our services.
          </p>
          <ul className="list-disc pl-5 space-y-2 mb-4">
            <li>You agree to use this service only for lawful purposes.</li>
            <li>You agree not to use this service to infringe on the copyrights of others.</li>
            <li>You understand that we do not host any content.</li>
            <li>We reserve the right to modify or terminate the service at any time.</li>
          </ul>
        </>
      )
    },
    about: {
      title: 'About Us',
      icon: <Info className="w-12 h-12 text-cyan-500 mb-4" />,
      text: (
        <>
          <p className="mb-4">
            TikSave Pro is a tool developed to help users download their favorite TikTok videos without watermarks for offline viewing and backup purposes.
          </p>
          <p className="mb-4">
            Our mission is to provide a fast, free, and easy-to-use tool that respects user privacy and works seamlessly across all devices.
          </p>
        </>
      )
    },
    home: { title: '', icon: null, text: null } // Should not render
  };

  const data = content[type];

  return (
    <div className="min-h-screen bg-slate-900 pt-20 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 shadow-xl">
          <div className="flex flex-col items-center text-center mb-8">
            {data.icon}
            <h1 className="text-3xl font-bold text-white">{data.title}</h1>
            <div className="w-16 h-1 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-full mt-4"></div>
          </div>
          <div className="text-slate-300 leading-relaxed text-lg">
            {data.text}
          </div>
        </div>
      </div>
    </div>
  );
};