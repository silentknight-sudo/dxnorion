import React from 'react';
import { MapPin, Plane, Navigation, Map, Download, Building, Compass, GraduationCap, HeartPulse } from 'lucide-react';

interface LocationPageProps {
  onOpenEnquiry: (contextTitle: string) => void;
  onNavigate: (path: string) => void;
}

export const LocationPage: React.FC<LocationPageProps> = ({ onOpenEnquiry }) => {
  const distances = [
    { icon: Navigation, name: 'Yamuna Expressway', distance: 'Direct access' },
    { icon: GraduationCap, name: 'Galgotias University', distance: '4 km' },
    { icon: HeartPulse, name: 'Drona Hospital', distance: '5 km' },
    { icon: GraduationCap, name: 'Gautam Buddha University', distance: '6 km' },
    { icon: GraduationCap, name: 'Noida International University', distance: '7 km' },
    { icon: Map, name: 'Pari Chowk', distance: '13 km' },
    { icon: Navigation, name: 'Noida Expressway', distance: '13 km' },
    { icon: HeartPulse, name: 'Yatharth Hospital', distance: '18 km' },
    { icon: HeartPulse, name: 'Kailash Hospital', distance: '18 km' },
    { icon: HeartPulse, name: 'Sharda Care Healthcity', distance: '20 km' },
    { icon: Plane, name: 'Noida International Airport', distance: '33 km' },
    { icon: GraduationCap, name: 'Amity University', distance: '35 km' },
    { icon: Building, name: 'DND Flyway', distance: '40 km' },
    { icon: Plane, name: 'IGI Airport', distance: '61 km' }
  ];

  return (
    <div className="max-w-4xl mx-auto pt-20 pb-24 px-4">
      <div className="text-center mb-8">
        <span className="text-[10px] sm:text-xs font-bold text-[#0E4D92] uppercase tracking-widest block mb-1">
          Sector 22D, Yamuna Expressway
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#111827]">
          DXN Orion Location
        </h1>
        <p className="text-xs sm:text-sm text-[#4B5563] mt-2 max-w-xl mx-auto">
          Plot No. GH-01/TS-06, Greenbay Golf Village, Sector 22D, Yamuna Expressway,
          Greater Noida.
        </p>
      </div>

      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-[#0E4D92] shadow-2xl mb-8">
        <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB]">
          <div className="flex items-center gap-2 text-sm font-bold text-[#111827]">
            <MapPin className="w-4 h-4 text-[#0E4D92]" />
            <span>Distances from DXN Orion</span>
          </div>
          <span className="text-xs text-[#0E4D92] bg-[#EAF1FB] px-3 py-0.5 rounded-full border border-[#E5E7EB] font-semibold">
            Approx. Distance
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#E5E7EB]">
                <th scope="col" className="py-3 pr-4 font-bold text-[#111827]">Destination</th>
                <th scope="col" className="py-3 text-right font-bold text-[#111827]">Distance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {distances.map((item) => {
                const Icon = item.icon;
                return (
                  <tr key={item.name}>
                    <td className="py-3 pr-4">
                      <span className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-[#EAF1FB] border border-[#E5E7EB] flex items-center justify-center text-[#0E4D92] shrink-0">
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="font-semibold text-[#111827]">{item.name}</span>
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <span className="font-bold text-[#0E4D92] bg-white px-2.5 py-1 rounded-lg border border-[#E5E7EB] whitespace-nowrap">
                        {item.distance}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="text-[11px] text-[#4B5563] mt-4 leading-relaxed">
          Distances are approximate and shown for reference only. Please verify routes and
          distances independently before making any decision.
        </p>

        <div className="mt-6 pt-4 border-t border-[#E5E7EB] text-center">
          <button
            onClick={() => onOpenEnquiry('Location & Site Visit Enquiry')}
            className="w-full sm:w-auto py-3 px-8 rounded-xl gold-gradient-bg text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-black/5 cursor-pointer flex items-center justify-center gap-2 mx-auto"
          >
            <Download className="w-4 h-4 text-white" />
            <span>Enquire About Location &amp; Site Visit</span>
          </button>
        </div>
      </div>

      <div className="glass-panel p-5 rounded-3xl border border-[#E5E7EB] overflow-hidden shadow-xl mb-10">
        <h3 className="font-bold text-base text-[#111827] mb-3 flex items-center gap-2">
          <Compass className="w-4 h-4 text-[#0E4D92]" />
          <span>Location Map</span>
        </h3>

        <div className="relative w-full h-72 sm:h-96 rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white">
          <iframe
            title="DXN Orion Sector 22D Yamuna Expressway Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56214.3724890666!2d77.5312!3d28.2831!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cc28faecb47f7%3A0x6e2c38d4f40f29bf!2sSector%2022D%2C%20Yamuna%20Expressway%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="absolute top-3 left-3 bg-white px-3 py-1.5 rounded-xl border border-[#E5E7EB] text-xs text-[#111827] shadow-lg">
            <span className="text-[10px] text-[#0E4D92] uppercase font-bold block">Project Address</span>
            <span className="font-bold">
              Plot No. GH-01/TS-06, Greenbay Golf Village, Sector 22D, Yamuna Expressway, Greater Noida
            </span>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 text-xs">
        <div className="glass-panel p-5 rounded-2xl border border-[#E5E7EB]">
          <h4 className="font-bold text-sm text-[#0E4D92] mb-2">Golf-Estate Setting</h4>
          <p className="text-[#4B5563] leading-relaxed">
            DXN Orion is planned across approx. 10.5 acres in Greenbay Golf Village with seven
            Art Deco-inspired towers and approx. 80% planned open space.
          </p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-[#E5E7EB]">
          <h4 className="font-bold text-sm text-[#0E4D92] mb-2">Yamuna Expressway Access</h4>
          <p className="text-[#4B5563] leading-relaxed">
            The project has direct access to the Yamuna Expressway, with Pari Chowk approx.
            13 km away and Noida International Airport approx. 33 km away.
          </p>
        </div>
      </div>
    </div>
  );
};
