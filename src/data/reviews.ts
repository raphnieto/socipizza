// Google reviews sorted by landing page. Quotes are verbatim excerpts.
// `post` = Instagram post code from img.insta (shows that event photo + location);
// otherwise the card is a quote card with the reviewer's Google profile photo (av) or an initial.
export type Review = { name: string; ev: string; quote: string; post?: string; av?: string; initial?: string };

export const reviewsByPage: Record<'weddings' | 'parties' | 'corporate', Review[]> = {
  weddings: [
    { name: 'Alex S.', ev: 'Wedding', post: 'DgdopPzmIqK', quote: 'I wish I could give Raphael and his team more than just five stars.' },
    { name: 'Barbara B.', ev: 'Wedding, 200 guests', initial: 'B', quote: 'Soci Pizza did an amazing job serving up fresh authentic Italian pizza at our daughter’s wedding for 200 attendees!' },
    { name: 'Jonathan G.', ev: 'Wedding', post: 'DdkM5EXFYBX', quote: 'The main star for me was the 72-hour fermented dough.' },
    { name: 'Katherine T.', ev: 'Wedding', initial: 'K', quote: 'Everyone RAVED about how delicious the pizzas were.' },
    { name: 'Marielys L.', ev: 'Rehearsal dinner', post: 'Dgykc-hjUtQ', quote: 'They helped make such a special evening even more memorable for us.' },
    { name: 'Regan R.', ev: 'Backyard wedding', initial: 'R', quote: 'Truly one of the best decisions we made for our wedding.' },
    { name: 'Rebekka S.', ev: 'Wedding', post: 'DW6_muRlSjn', quote: 'Loved working with Soci Pizza for our wedding! Highly recommend.' },
    { name: 'JP H.', ev: 'Wedding reception', initial: 'J', quote: 'The pizza is probably the best we ever had.' },
    { name: 'Tucker O.', ev: 'Rehearsal dinner', post: 'De9owAAjRJ0', quote: 'There was also ZERO STRESS in terms of coordination. They’ve got a great system!' },
    { name: 'Ann J.', ev: 'Engagement party', initial: 'A', quote: 'Truly reminded us of sitting in a piazza in Italy enjoying the real thing!' },
    { name: 'Hannah W.', ev: 'Engagement party', post: 'DaBLVhuFXD2', quote: 'The pizza truck made for a great photo op for us and all our guests.' },
    { name: 'Kerry L.', ev: 'Rehearsal dinner', av: 'kerry-long', quote: 'The crust was 1000/10, light, crispy, airy, all the good stuff!' },
    { name: 'Jimmy R.', ev: 'Engagement party', initial: 'J', quote: 'I couldn’t imagine celebrating my engagement any other way!' },
    { name: 'Nikki W.', ev: 'Wedding show', av: 'nikki-whitt', quote: '10 out of 10 experience! Had their pizza at a wedding show and I came back for seconds!' },
  ],
  parties: [
    { name: 'Greyson S.', ev: 'Halloween party', post: 'DQZ6R3qEXbg', quote: 'We had the best experience with Soci Pizza. The pizza was absolutely delicious.' },
    { name: 'Hiram M.', ev: 'Baby shower', initial: 'H', quote: 'Our guests kept talking about how good everything was.' },
    { name: 'Arsalan D.', ev: 'Private party', post: 'DYPsjmKjbSX', quote: 'Best pizza in town! Not just in the catering or food truck category but across the board!' },
    { name: 'Gregory H.', ev: 'Birthday party', initial: 'G', quote: 'They came thru with excellent service, food, and communication.' },
    { name: 'Carol W.', ev: 'Engagement party', av: 'carol-wessler', quote: 'It was perfect for a backyard party and elevated the celebration!' },
    { name: 'Hannah W.', ev: 'Engagement party', post: 'DaBLVhuFXD2', quote: 'The pizza truck made for a great photo op for us and all our guests.' },
    { name: 'Isaac W.', ev: 'Birthday party', initial: 'I', quote: 'Best margherita pizza I’ve had in a while. 10/10 would recommend.' },
    { name: 'Annmarie K.', ev: 'New Year’s Eve party', initial: 'A', quote: 'The perfect mobile Neapolitan pizza setup and a total hit with our New Year’s Eve guests.' },
    { name: 'Chris B.', ev: 'Party', initial: 'C', quote: 'Recommend them for your party for sure.' },
    { name: 'Anna P.', ev: 'Private event', av: 'anna-louise-pickens', quote: '10/10 communication, and the Pizza was delicious!' },
    { name: 'Catherine D.', ev: 'Private event', av: 'catherine-davidge', quote: 'I’ve had NY, Chicago, homemade, frozen… Soci is far and away the best.' },
  ],
  corporate: [
    { name: 'East Coast Towing', ev: 'Team luncheon', av: 'east-coast-towing', quote: 'This was our first time hosting a luncheon for our team, and we were thoroughly impressed!' },
    { name: 'Tucker O.', ev: 'Rehearsal dinner', post: 'De9owAAjRJ0', quote: 'There was also ZERO STRESS in terms of coordination. They’ve got a great system!' },
    { name: 'Annmarie K.', ev: 'New Year’s Eve party', initial: 'A', quote: 'From start to finish, the process was effortless. The team handled everything seamlessly.' },
    { name: 'Arsalan D.', ev: 'Private party', post: 'DYPsjmKjbSX', quote: 'Best pizza in town! Not just in the catering or food truck category but across the board!' },
    { name: 'Gregory H.', ev: 'Birthday party', initial: 'G', quote: 'The team was prompt and efficient and worked in extreme heat conditions.' },
    { name: 'Sanctuary Farm', ev: 'Event venue', av: 'sanctuary-farm-host', quote: 'Their simple, efficient setup made it easy to serve a large group quickly.' },
    { name: 'Anna P.', ev: 'Private event', av: 'anna-louise-pickens', quote: '10/10 communication, and the Pizza was delicious!' },
    { name: 'Catherine D.', ev: 'Private event', av: 'catherine-davidge', quote: 'The owner gave a demo of his carefully selected ingredients and cooking process.' },
  ],
};
