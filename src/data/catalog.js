const apple = [
  ...['17 Pro Max','17 Pro','17','16 Pro Max','16 Pro','16 Plus','16','16e','15 Pro Max','15 Pro','15 Plus','15','14 Pro Max','14 Pro','14 Plus','14','13 Pro Max','13 Pro','13','13 mini','12 Pro Max','12 Pro','12','12 mini','11 Pro Max','11 Pro','11','XS Max','XS','XR','X','8 Plus','8','SE (2022)','SE (2020)'].map(x => `iPhone ${x}`)
];
const samsung = [
  ...['S25 Ultra','S25+','S25','S24 Ultra','S24+','S24','S23 Ultra','S23+','S23','S22 Ultra','S22+','S22','S21 Ultra','S21+','S21','S20 FE','S20 Ultra','S20+','S20','Note 20 Ultra','Note 20','Note 10+','Note 10','Z Fold6','Z Fold5','Z Fold4','Z Flip6','Z Flip5','Z Flip4'].map(x => `Galaxy ${x}`),
  ...['A56','A55','A54','A53','A36','A35','A34','A33','A26','A25','A24','A16','A15','A14','M55','M54','M35','M34','M15','F55','F54','F34','F15'].map(x => `Galaxy ${x}`)
];
const pixel = ['10 Pro XL','10 Pro','10','9 Pro XL','9 Pro','9','9a','8 Pro','8','8a','7 Pro','7','7a','6 Pro','6','6a','5','5a'].map(x => `Pixel ${x}`);
const oneplus = ['13','13R','12','12R','11','11R','10 Pro','10T','Nord 5','Nord 4','Nord 3','Nord CE4','Nord CE4 Lite','Nord CE3','Nord CE3 Lite','Open','9 Pro','9','8T'].map(x => `OnePlus ${x}`);
const motorola = ['Edge 60 Pro','Edge 60 Fusion','Edge 50 Ultra','Edge 50 Pro','Edge 50 Fusion','Edge 50 Neo','Edge 40 Neo','Edge 40','Razr 60 Ultra','Razr 50 Ultra','Razr 50','G85','G75','G64','G54','G34','G24'].map(x => `Motorola ${x}`);
const oppo = ['Reno 14 Pro','Reno 14','Reno 13 Pro','Reno 13','Reno 12 Pro','Reno 12','Reno 11 Pro','Reno 11','F29 Pro+','F27 Pro+','F27','F25 Pro','A5 Pro','A3 Pro','A79','A78','A59'].map(x => `OPPO ${x}`);
const vivo = ['X200 Pro','X200','X100 Pro','X100','V50','V40 Pro','V40','V30 Pro','V30','V29 Pro','V29','T4','T3 Ultra','T3 Pro','T3','Y200 Pro','Y200','Y100'].map(x => `vivo ${x}`);
const poco = ['F7 Ultra','F7 Pro','F7','F6','F6 Pro','F5','F5 Pro','X7 Pro','X7','X6 Pro','X6','X5 Pro','M7 Pro','M6 Pro','M6','C75'].map(x => `POCO ${x}`);
const realme = ['GT 7 Pro','GT 6','GT 6T','GT 5 Pro','13 Pro+','13 Pro','13+','13','12 Pro+','12 Pro','12+','12','P3 Pro','P2 Pro','P1 Pro','P1','Narzo 70 Pro','Narzo 70'].map(x => `realme ${x}`);
const redmi = ['Note 14 Pro+','Note 14 Pro','Note 14','Note 13 Pro+','Note 13 Pro','Note 13','Note 12 Pro+','Note 12 Pro','Note 12','13 5G','13C','12 5G','12C','11 Prime','10 Prime'].map(x => `Redmi ${x}`);

export const brands = [
  { name:'Apple', key:'apple', image:'/images/iphone.webp', models:apple },
  { name:'Samsung', key:'samsung', image:'/images/samsung.webp', models:samsung },
  { name:'OnePlus', key:'oneplus', image:'/images/oneplus.webp', models:oneplus },
  { name:'Google Pixel', key:'pixel', image:'/images/pixel.webp', models:pixel },
  { name:'Motorola', key:'motorola', image:'/images/motorola.webp', models:motorola },
  { name:'OPPO', key:'oppo', image:'/images/oppo.webp', models:oppo },
  { name:'vivo', key:'vivo', image:'/images/vivo.webp', models:vivo },
  { name:'POCO', key:'poco', image:'/images/poco.webp', models:poco },
  { name:'realme', key:'realme', image:'/images/realme.webp', models:realme },
  { name:'Redmi', key:'redmi', image:'/images/redmi.webp', models:redmi }
];

export const services = [
  { icon:'▣', name:'Screen replacement', desc:'Cracked glass, display lines or touch issues', price:1499 },
  { icon:'◈', name:'Back glass replacement', desc:'Cracked, shattered or scratched rear glass panel', price:1299 },
  { icon:'◉', name:'Battery replacement', desc:'Fast drain, overheating or sudden shutdowns', price:999 },
  { icon:'ϟ', name:'Charging port repair', desc:'Loose cable, slow or no charging', price:699 },
  { icon:'◎', name:'Camera repair', desc:'Blur, focus issues or damaged camera glass', price:899 },
  { icon:'◖', name:'Speaker & microphone', desc:'Low volume or unclear call audio', price:599 },
  { icon:'✧', name:'Water damage inspection', desc:'Professional diagnosis and recovery', price:1199 }
];
