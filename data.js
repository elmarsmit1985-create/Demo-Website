// All photos and videos load from the current Jump-Aholics website.
// To host them with this site instead, copy the files and change this one line.
const MEDIA = 'https://jumpaholics.co.za/wp-content/uploads/';

// Pictures kept in this site's own assets folder are used as they are.
const pic = path => path.startsWith('assets/') ? path : MEDIA + path;

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const ONLINE = ['10 Minutes Cardio with Ilse', '10 Minutes Tabata with Ilse', 'Rebounding Tabata with Ilse', 'Rebounding Cardio with Ilse', 'Rebounding Cardio with Ilse 2', 'Rebounding Cardio with Ilse 3', '15 Minutes Rebounding with Ilse', '15 Minutes Upper Body with Ilse'];

// price: number, or prices: {option: number} when the first option sets the price
const PRODUCTS = [
  { id: 'online-8', cat: 'online', name: 'Jump Online 8-Video Package', price: 350, img: '2025/03/Jump1-1.png', list: ONLINE },
  { id: 'online-1', cat: 'online', name: 'Jump Online Single Video', price: 80, img: '2025/03/Jump2-1.png', opts: { Video: ONLINE } },

  { id: 'glitter-cap', cat: 'apparel', name: 'Glitter Cap', price: 250, img: '2024/10/8-2.png' },
  { id: 'visor-cap', cat: 'apparel', name: 'Visor Cap', price: 180, img: '2024/10/7-3.png' },
  { id: 'shoes', cat: 'apparel', name: 'Rebounding Shoes', price: 400, img: '2024/10/6-2.png', opts: { 'Shoe size': ['2', '3', '4', '5', '6', '7', '8', '9'] } },
  { id: 'socks', cat: 'apparel', name: 'Rebounding Socks', price: 150, img: '2024/10/5-2.png' },
  { id: 'we-wee', cat: 'apparel', name: 'Wé-Wéé Jumpers', price: 350, img: '2024/10/4-2.png', opts: { Size: SIZES } },
  { id: 'puffer', cat: 'apparel', name: 'Puffer Jacket', price: 850, img: '2024/10/3-2.png', opts: { Size: SIZES, Colour: ['Black', 'White'] } },
  { id: 'hoodie', cat: 'apparel', name: 'Hoodie', price: 400, img: '2024/10/2.png', opts: { Size: SIZES, Colour: ['Blue', 'Red', 'Black', 'White', 'Pink', 'Green', 'Purple', 'Navy'] } },
  { id: 'racerback', cat: 'apparel', name: 'Racerback Tops', price: 320, img: '2024/10/Musa-Yukutwana-2.png', opts: { Size: SIZES, Colour: ['Black', 'Pink'] } },

  { id: 'solobounce', cat: 'rebounders', name: 'SoloBounce, no handlebar', price: 3699, img: '2026/12/Musa-Yukutwana-2.png' },
  { id: 'bouncebuddy', cat: 'rebounders', name: 'BounceBuddy', price: 2500, img: '2024/12/Musa-Yukutwana-4.png', text: 'Round kiddies rebounder with individual bungees and a red powder-coated frame. No handlebar included.' },
  { id: 'corebounce', cat: 'rebounders', name: 'CoreBounce Rebounders', price: 4199, img: '2024/10/Musa-Yukutwana-1.png', text: 'Non-foldable, with individual bungees and a handlebar included. The Max is round, the HexaMax is a hexagon.', opts: { Range: ['CoreBounce Max', 'CoreBounce HexaMax'] } },
  { id: 'js44', cat: 'rebounders', name: 'JumpSport Pro 44″ Series', prices: { '550f Pro': 10550, '570 Pro': 13950 }, img: '2025/01/3.png', imgs: { '570 Pro': '2025/01/4.png' }, opts: { Model: ['550f Pro', '570 Pro'] }, list: ['Larger 44″ surface with more freedom to move', '36 EnduroLast XF 4-knot elastic cords for a firmer, more responsive bounce', 'For higher-intensity workouts, group classes and personal training', 'Lightweight folding model available', 'Commercial-grade 16-gauge round steel tubing', 'Stacks up to 10 units', 'Arched legs that resist tipping', '60-day free trial of streaming workouts'] },
  { id: 'js39', cat: 'rebounders', name: 'JumpSport Pro 39″ Series', prices: { '350 Pro': 7600, '370 Pro': 8500 }, img: '2025/01/1.png', imgs: { '370 Pro': '2025/01/2.png' }, opts: { Model: ['350 Pro', '370 Pro'] }, list: ['For club or home use', '36 adjustable EnduroLast 4-knot cords, club tested for over 1.5 million bounces', 'Over 40% less impact than traditional rebounders', 'Commercial-grade 16-gauge round steel tubing', 'Stacks up to 10 units', 'Arched legs that resist tipping', '60-day free trial of streaming workouts'] },

  { id: 'jump-start', cat: 'supplements', name: 'Jump Start Pre-Workout', price: 449, img: '2024/09/1.png', img2: '2024/09/2.png', text: 'Concentrated power and performance, intense focus and fast recovery, with no energy crash. Suitable for men and women.', opts: { Flavour: ['Strawberry Candy', 'Peach Rings'] } },
  { id: 'bounce-back', cat: 'supplements', name: 'Bounce Back Post-Workout', price: 499, img: '2024/09/4.png', img2: '2024/09/6.png', opts: { Flavour: ['Blueberry Litchi', 'Mango Cherry'] } },

  { id: 'bottle', cat: 'accessories', name: 'Water Bottle', price: 350, img: '2024/10/9-1.png', opts: { Colour: ['Red', 'Blue', 'Pink', 'White', 'Black', 'Gold', 'Green'] } },
  { id: 'w15', cat: 'accessories', name: '1.5 kg Weights', price: 200, img: '2024/10/11.png' },
  { id: 'w05', cat: 'accessories', name: '0.5 kg Weights', price: 200, img: '2024/10/11.png' },
  { id: 'toggle', cat: 'accessories', name: 'Bungee Toggle Replacement', price: 20, img: '2024/10/22.png' },
];

const P = 'https://www.google.com/maps/place/', Q = 'https://www.google.com/maps/search/?api=1&query=';
// area: which filter the studio shows under. phones: [number, name if shared]
const STUDIOS = [
  { name: 'Ilse', place: 'Parkrand, Milnerton and Pretoria East', area: ['East Rand', 'Pretoria', 'Further afield'], phones: [['082 065 5738']], img: '2023/02/WhatsApp-Image-2023-02-02-at-09.47.52-367x367.png', maps: [['Parkrand', P + '150+Trichardts+Rd,+Parkrand,+Boksburg,+1459/'], ['Milnerton', 'https://share.google/5MVJm0mWJNWqVowh1'], ['Pretoria East', 'https://maps.app.goo.gl/VezaoHoCxmCCb6rx9']] },
  { name: 'Megan', place: 'Sunnyridge', area: ['East Rand'], phones: [['078 075 7789']], img: '2025/03/Untitled-design-3-367x367.png', maps: [['', P + '85+Northridge+Ave,+Sunnyridge,+Germiston,+1401/']] },
  { name: 'Sonja & Lelani', place: 'Northmead', area: ['East Rand'], phones: [['072 898 4989', 'Sonja'], ['061 365 3546', 'Lelani']], img: '2026/01/New-2-367x367.png', maps: [['', Q + '-26.1739895,28.3290072']] },
  { name: 'Helga', place: 'Silverlakes', area: ['Pretoria'], phones: [['082 828 8909']], img: '2023/03/WhatsApp-Image-2023-03-09-at-20.09.43-367x367.png', maps: [['', P + '136+Jaguar+Cres,+Silver+Stream+Estate,+0054/']] },
  { name: 'Lise', place: 'Boksburg', area: ['East Rand'], phones: [['072 622 2834']], img: '2025/10/Untitled-design-1-367x367.png', maps: [['', 'https://maps.app.goo.gl/Ku5Ac6Z41Pg9ob9X8']] },
  { name: 'Mariska', place: 'Springs, Selcourt-Nigel and Sundra', area: ['East Rand'], phones: [['084 866 9461']], img: 'assets/mariska.jpg', maps: [['Springs', 'https://maps.app.goo.gl/zvwVjVLwJea5qEDz6'], ['Selcourt-Nigel', P + '32+Ramona+Rd,+Selcourt,+Springs,+1567/'], ['Sundra (AGS Lighuis, Witbankweg 35)', Q + 'AGS+Lighuis+Sundra&query_place_id=ChIJ_UDNlogvlR4RjQ9--_3X6eE']] },
  { name: 'Charne', place: 'Heidelberg', area: ['Further afield'], phones: [['076 448 9612']], img: '2024/11/Untitled-design-1-367x367.png', maps: [['', P + '58+Begeman+St,+Heidelberg,+1441/']] },
  { name: 'Geraldine', place: 'White River', area: ['Further afield'], phones: [['076 302 2086']], img: '2025/02/Untitled-design-3-367x367.png', maps: [['', P + '79+Burger+St,+White+River,+1240/']] },
  { name: 'Gemma', place: 'Bedfordview', area: ['Johannesburg'], phones: [['073 973 3728']], img: '2023/02/WhatsApp-Image-2023-02-02-at-10.35.01-367x367.png', maps: [['', P + '17+St+Davids+Rd,+Malvern+East,+Germiston,+1401/']] },
  { name: 'Amandie', place: 'Faerie Glen', area: ['Pretoria'], phones: [['072 425 2504']], img: '2024/07/Untitled-design-5-367x367.png', maps: [['', P + '1018+Olympus+Dr,+Faerie+Glen,+Pretoria,+0081/']] },
  { name: 'Nicolene', place: 'Freeway Park', area: ['East Rand'], phones: [['082 613 9595']], img: '2023/12/nicolene-367x367.png', maps: [['', P + '3+Onrust+Rd,+Freeway+Park,+Boksburg,+1459/']] },
  { name: 'Roelien', place: 'Fairland and Linden', area: ['Johannesburg'], phones: [['081 494 5515']], img: '2023/02/WhatsApp-Image-2023-02-02-at-10.33.25-367x367.png', maps: [['Fairland', 'https://maps.app.goo.gl/9GaWuApRq132KwCh7'], ['Linden Bowling Club', 'https://maps.app.goo.gl/s8SttyzfA7TPrH3W8']] },
  { name: 'Jessica', place: '35 Gwarrie Street, Glen Marais', area: ['East Rand'], phones: [['071 677 1253']], img: '2023/02/WhatsApp-Image-2023-02-02-at-10.43.51-367x367.png', maps: [['', 'https://goo.gl/maps/1UPb71Jb9Tj3UNAz6']] },
  { name: 'Charlene & Belicia', place: 'Montana', area: ['Pretoria'], phones: [['081 360 4901']], img: '2024/09/Untitled-design-1-367x367.png', maps: [['', 'https://maps.app.goo.gl/j3djKREdgsJ5cdpH9']] },
  { name: 'Charmaine', place: 'Lambton', area: ['East Rand'], phones: [['083 292 4632']], img: '2023/02/WhatsApp-Image-2023-02-02-at-10.40.46-367x367.png', maps: [['', P + '191+S+Rand+Rd,+Hazel+Park,+Germiston,+1401/']] },
  { name: 'Esme', place: '65 Graham Road, Shere, Pretoria East', area: ['Pretoria'], phones: [['082 820 1220']], img: '2023/02/WhatsApp-Image-2023-02-02-at-10.53.14-367x367.png', maps: [['', 'https://goo.gl/maps/Gd6WcgNURVkuKHqKA']] },
  { name: 'Maruske', place: 'Dalview', area: ['East Rand'], phones: [['078 577 3118']], img: '2023/02/WhatsApp-Image-2023-02-02-at-10.58.41-367x367.png', maps: [['', P + '70+Van+Der+Walt+Rd,+Dalview,+Brakpan,+1541/']] },
  { name: 'Rénata', place: 'Delville and Alberton', area: ['East Rand'], phones: [['072 052 8040']], img: '2023/02/WhatsApp-Image-2023-02-02-at-11.33.37-367x367.png', maps: [['Delville', Q + 'laerskool+delville'], ['Alberton', P + '10+Elandsfontein+Dr,+Verwoerdpark,+Alberton,+1457/']] },
  { name: 'Louise', place: 'Witbank', area: ['Further afield'], phones: [['072 581 0769']], img: '2024/05/Untitled-design-367x367.png', maps: [['', P + '50+Mona+St,+Modelpark,+eMalahleni,+1034/']] },
  { name: 'Nadine', place: 'Bartlett', area: ['East Rand'], phones: [['083 295 2684']], img: '2023/03/WhatsApp-Image-2023-03-06-at-13.46.05-367x367.png', maps: [['', P + '82+Ridge+Rd,+Bartlett,+Boksburg,+1459/']] },
  { name: 'Michelle', place: 'Boksburg West', area: ['East Rand'], phones: [['076 010 4333']], img: '2023/12/Mcihele-367x367.png', maps: [['', Q + '-26.1838135,28.2349664']] },
  { name: 'Nicole & Margaret', place: 'Witfield', area: ['East Rand'], phones: [['079 641 9131', 'Nicole'], ['083 309 0260', 'Margaret']], img: '2026/01/New-1-367x367.png', maps: [['', P + '3+Koen+St,+Witfield,+Boksburg,+1459/']] },
  { name: 'Ashlee', place: 'Benoni AH', area: ['East Rand'], phones: [['060 942 5622']], img: '2026/09/2.png', maps: [['', 'https://maps.app.goo.gl/DmVgDTqHnph9jYJQ8']] },
  { name: 'Chantel', place: 'Harties', area: ['Further afield'], phones: [['082 449 8089']], img: '2026/12/2-367x367.png', maps: [['', 'https://maps.app.goo.gl/UNidwPxAjFVDUSB26']] },
];
