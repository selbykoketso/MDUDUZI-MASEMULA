'use client';

import {
  Marquee,
  MarqueeContent,
  MarqueeFade,
  MarqueeItem,
} from '@/components/ui/shadcn-io/marquee';
import Image from "next/image"

const ClientMarquee = () => {
  const clients = [
    { id: 1, name: 'Debonairs Pizza', logoUrl: '/images/clients/debonairs-logo.png' },
    { id: 2, name: 'Jacobs Coffee', logoUrl: '/images/clients/jacobs-logo.png' },
    { id: 3, name: "Baizel's Shoe Care", logoUrl: '/images/clients/baizels-logo.png' },
    { id: 4, name: 'All White Picnic', logoUrl: '/images/clients/allwhite-logo.png' },
    { id: 5, name: 'Kwandebeli Combined School', logoUrl: '/images/clients/kwandebeli-logo.png' },
    { id: 6, name: 'Mr. Mabitsi', logoUrl: '/images/clients/mabitsi-logo.png' },
    { id: 7, name: 'Siyabuswa Debonairs', logoUrl: '/images/clients/siyabuswa-debonairs-logo.png' },
    { id: 8, name: 'Newcastle Jacobs', logoUrl: '/images/clients/newcastle-jacobs-logo.png' },
    { id: 9, name: "Baizel's Partner", logoUrl: '/images/clients/baizels-partner-logo.png' },
    { id: 10, name: 'All White Event', logoUrl: '/images/clients/allwhite-event-logo.png' },
  ];

 return (
  <div className="flex size-full items-center justify-center bg-background">
    <Marquee className="bg-gray-100">
      <MarqueeFade side="left" />
      <MarqueeFade side="right" />
      <MarqueeContent>
        {clients.concat(clients).map((client, index) => (
          <MarqueeItem
            key={index}
            className="h-52 w-52 flex items-start justify-center"
          >
            <div className="flex flex-col items-center text-center">
              <Image
                alt={client.name}
                src={client.logoUrl}
                className="h-35 w-35 object-contain rounded-full"
              />
              <span className="mt-2 text-sm">{client.name}</span>
            </div>
          </MarqueeItem>
        ))}
      </MarqueeContent>
    </Marquee>
  </div>
);
};

export default ClientMarquee;
