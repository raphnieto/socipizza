// All images now live in /public/images (downloaded from Squarespace, converted to WebP).
const I = (n: string) => `/images/${n}`;

export const img = {
  logo: I('soci-pizza-truck-catering-red-logo.webp'),
  favicon: I('favicon.png'),
  ogImage: I('soci-landscape-logo.webp'),
  heroTruck: I('soci-pizza-truck-catering-raleigh-durham-nc.webp'),
  cardWeddings: I('soci-pizza-truck-for-weddings-carrboro-nc.webp'),
  cardParties: I('backyard-engagement-party-soci-pizza-nc.webp'),
  cardCorporate: I('corporate-pizza-catering-soci-raleigh-nc.webp'),
  pkgChef: I('soci-private-pizza-chef-raleigh-nc.webp'),
  pkgTent: I('tent-package-thumbnail-soci-pizza-raleigh-nc.webp'),
  pkgTruck: I('truck-package-thumbnail-soci-pizza-catering-nc.webp'),
  pkg2Truck: I('truck-package-vintage-pizza-truck-soci-nc.webp'),
  pkg2Moto: I('moto-package-scooter-sidecar-wedding-soci-nc.webp'),
  pkg2Tent: I('tent-package-soci-pizza-catering-raleigh-nc.webp'),
  pkg2Chef: I('chef-package-private-pizza-chef-soci-pizza-nc.webp'),
  insta: [
    { src: I('instagram-soci-pizza-dablvhufxd2.webp'), href: 'https://www.instagram.com/p/DaBLVhuFXD2/', alt: 'Soci pizza truck with the PIZZA sign lit' },
    { src: I('instagram-soci-pizza-ddkm5exfybx.webp'), href: 'https://www.instagram.com/p/DdkM5EXFYBX/', alt: 'Bride and groom with the Soci pizza truck' },
    { src: I('instagram-soci-pizza-dyfiwdipxnm.webp'), href: 'https://www.instagram.com/p/DYfiwDiPXnM/', alt: 'Margherita pizza held up by the Soci truck' },
    { src: I('instagram-soci-pizza-dads79wfbxr.webp'), href: 'https://www.instagram.com/p/DadS79WFbXr/', alt: 'Soci vintage pizza truck set up at an event' },
    { src: I('instagram-soci-pizza-dgykc-hjutq.webp'), href: 'https://www.instagram.com/p/Dgykc-hjUtQ/', alt: 'Couple in the Soci scooter cab at their wedding' },
    { src: I('instagram-soci-pizza-de9owaajrj0.webp'), href: 'https://www.instagram.com/p/De9owAAjRJ0/', alt: 'Neapolitan pizzas on a red checkered table' },
    { src: I('instagram-soci-pizza-datwkclfe7c.webp'), href: 'https://www.instagram.com/p/DatWKcLFe7C/', alt: 'Pizzaiolo in the Soci truck window' },
    { src: I('instagram-soci-pizza-dw6-murlsjn.webp'), href: 'https://www.instagram.com/p/DW6_muRlSjn/', alt: 'Wedding couple by the Soci pizza truck' },
    { src: I('instagram-soci-pizza-dqz6r3qexbg.webp'), href: 'https://www.instagram.com/p/DQZ6R3qEXbg/', alt: 'Pepperoni pizza coming out of the oven' },
    { src: I('instagram-soci-pizza-dvurynzdsza.webp'), href: 'https://www.instagram.com/p/DVUrYnzDSza/', alt: 'Pizzaiolo with a pizza box by the Soci truck' },
    { src: I('instagram-soci-pizza-dt6u9dejz61.webp'), href: 'https://www.instagram.com/p/DT6U9DejZ61/', alt: 'Party guests in front of the Soci pizza truck at night' },
    { src: I('instagram-soci-pizza-dtebmcudus-.webp'), href: 'https://www.instagram.com/p/DTEbmcUDUS-/', alt: 'Pizzaiolo holding two fresh Neapolitan pizzas' },
    { src: I('instagram-soci-pizza-dgdoppzmiqk.webp'), href: 'https://www.instagram.com/p/DgdopPzmIqK/', alt: 'Guests in the red Soci Moto scooter' },
    { src: I('instagram-soci-pizza-dgipssfom7q.webp'), href: 'https://www.instagram.com/p/DgiPSSfoM7Q/', alt: 'Soci pizzaiolo tasting a slice' },
    { src: I('instagram-soci-pizza-denmnkydqm4.webp'), href: 'https://www.instagram.com/p/DeNmNkYDQm4/', alt: 'Soci crew holding fresh pizzas' },
    { src: I('instagram-soci-pizza-dxfjitufeo6.webp'), href: 'https://www.instagram.com/p/DXFjITUFeo6/', alt: 'Soci serving pizza to wedding guests' },
    { src: I('instagram-soci-pizza-dypsjmkjbsx.webp'), href: 'https://www.instagram.com/p/DYPsjmKjbSX/', alt: 'Soci crew serving pizza at a backyard party' },
  ],
};

/** Kept for compatibility with pages that pass a width; local files ignore it. */
export const sized = (src: string, _w = 1500) => src;
