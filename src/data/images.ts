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
    { src: I('instagram-soci-pizza-dablvhufxd2.webp'), href: 'https://www.instagram.com/p/DaBLVhuFXD2/', alt: 'Soci Pizza truck with its lit PIZZA sign at an engagement party in Hillsborough, NC', loc: 'Hillsborough, NC', cap: 'A 50-guest Italian-themed engagement party at the family’s home.' },
    { src: I('instagram-soci-pizza-ddkm5exfybx.webp'), href: 'https://www.instagram.com/p/DdkM5EXFYBX/', alt: 'Bride and groom with the Soci pizza truck at their wedding in Liberty, NC', loc: 'Liberty, NC', cap: 'An intimate weekend wedding. Despite the forecast, the rain stayed away.' },
    { src: I('instagram-soci-pizza-dyfiwdipxnm.webp'), href: 'https://www.instagram.com/p/DYfiwDiPXnM/', alt: 'Fresh Neapolitan margherita pizza by the Soci truck in Chapel Hill, NC', loc: 'Chapel Hill, NC', cap: 'Margherita fresh out of the oven and on its way to guests.' },
    { src: I('instagram-soci-pizza-dads79wfbxr.webp'), href: 'https://www.instagram.com/p/DadS79WFbXr/', alt: '1994 Piaggio Ape pizza truck at Heights House Hotel in Raleigh, NC', loc: 'Heights House Hotel, Raleigh', cap: 'Our 1994 Piaggio Ape at the venue’s Summer Showcase.' },
    { src: I('instagram-soci-pizza-dgykc-hjutq.webp'), href: 'https://www.instagram.com/p/Dgykc-hjUtQ/', alt: 'Couple in the Soci scooter cab at their rehearsal dinner in Apex, NC', loc: 'Apex, NC', cap: 'A rehearsal dinner where the couple welcomed us like family.' },
    { src: I('instagram-soci-pizza-de9owaajrj0.webp'), href: 'https://www.instagram.com/p/De9owAAjRJ0/', alt: 'Neapolitan pizzas at a rehearsal dinner at Sanctuary Farm near Chapel Hill, NC', loc: 'Sanctuary Farm, Chapel Hill', cap: 'Rehearsal dinner with our tent package: local and Italian flavors.' },
    { src: I('instagram-soci-pizza-datwkclfe7c.webp'), href: 'https://www.instagram.com/p/DatWKcLFe7C/', alt: 'Pizzaiolo in the Soci truck window at a wedding at Heights House Hotel, Raleigh', loc: 'Heights House Hotel, Raleigh', cap: 'Flowers are nice. Fresh Neapolitan pizza is unforgettable.' },
    { src: I('instagram-soci-pizza-dw6-murlsjn.webp'), href: 'https://www.instagram.com/p/DW6_muRlSjn/', alt: 'Wedding couple by the Soci pizza truck at their pizza wedding in Carrboro, NC', loc: 'Carrboro, NC', cap: 'A pizza wedding with the perfect laid-back vibe.' },
    { src: I('instagram-soci-pizza-dqz6r3qexbg.webp'), href: 'https://www.instagram.com/p/DQZ6R3qEXbg/', alt: 'Pepperoni and hot honey Neapolitan pizza from a Halloween party in Cary, NC', loc: 'Cary, NC', cap: 'Pepperoni and hot honey, the crowd favorite at a Halloween party.' },
    { src: I('instagram-soci-pizza-dvurynzdsza.webp'), href: 'https://www.instagram.com/p/DVUrYnzDSza/', alt: 'Soci pizzaiolo with a pizza box beside the vintage pizza truck in Raleigh, NC', loc: 'Raleigh, NC', cap: 'Building this little dream one event at a time.' },
    { src: I('instagram-soci-pizza-dt6u9dejz61.webp'), href: 'https://www.instagram.com/p/DT6U9DejZ61/', alt: 'Family gathered at the Soci pizza truck for a private party in Sanford, NC', loc: 'Sanford, NC', cap: 'A private family party gathered around the pizza truck.' },
    { src: I('instagram-soci-pizza-dtebmcudus-.webp'), href: 'https://www.instagram.com/p/DTEbmcUDUS-/', alt: 'Soci pizzaiolo Ajad holding fresh Neapolitan pizzas in Chapel Hill, NC', loc: 'Chapel Hill, NC', cap: 'Meet Ajad, our Neapolitan pizza maestro who grew up in Italy.' },
    { src: I('instagram-soci-pizza-dgdoppzmiqk.webp'), href: 'https://www.instagram.com/p/DgdopPzmIqK/', alt: 'Wedding guests in the Soci Moto scooter at Piece of Heaven in Siler City, NC', loc: 'Piece of Heaven, Siler City', cap: 'Wedding pizza with salad and caprese skewers on the side.' },
    { src: I('instagram-soci-pizza-dgipssfom7q.webp'), href: 'https://www.instagram.com/p/DgiPSSfoM7Q/', alt: 'Soci crew taste-testing pizza at a wedding at Piece of Heaven, Siler City, NC', loc: 'Piece of Heaven, Siler City', cap: 'Quality control: every pie gets a taste test before guests do.' },
    { src: I('instagram-soci-pizza-denmnkydqm4.webp'), href: 'https://www.instagram.com/p/DeNmNkYDQm4/', alt: 'Soci Pizza crew holding fresh Neapolitan pizzas at an event in Raleigh, NC', loc: 'Raleigh, NC', cap: 'The Soci crew, fresh pies in hand and ready to serve.' },
    { src: I('instagram-soci-pizza-dxfjitufeo6.webp'), href: 'https://www.instagram.com/p/DXFjITUFeo6/', alt: 'Soci serving Neapolitan pizza to guests at a pizza wedding in Carrboro, NC', loc: 'Carrboro, NC', cap: 'Five custom pizzas and gourmet salads, served non-stop.' },
    { src: I('instagram-soci-pizza-dypsjmkjbsx.webp'), href: 'https://www.instagram.com/p/DYPsjmKjbSX/', alt: 'Soci crew serving pizza at a private backyard party in Durham, NC', loc: 'Durham, NC', cap: 'Our tent package at a backyard party in Durham.' },
  ],
};

/** Kept for compatibility with pages that pass a width; local files ignore it. */
export const sized = (src: string, _w = 1500) => src;
