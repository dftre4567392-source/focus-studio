import {services} from './content.js';
export function calculate(hours,id){const rate=services.find(s=>s.id===id)?.price;const n=Number(hours);if(!Number.isFinite(n)||n<1||n>12||!rate)throw new Error('Укажите от 1 до 12 часов и тариф');return Math.round(n*rate);}
