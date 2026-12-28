/** Pronunciation hints only. The museum always shows the translator's original text. */
const names: Record<string, string> = {
  'Yuri': 'Juri', 'Denisyuk': 'Denisjuk', 'Yulia': 'Julia', 'Krakau': 'Krakaŭ', 'Dmitry': 'Dmitri',
  'J. D.': 'jo do', 'S. K.': 'so ko', 'G. Godfrey': 'go Godfri',
  'MIT': 'mo i to', 'IBM': 'i bo mo', 'NASA': 'Nasa', 'CAVE': 'Kejv', 'SIGGRAPH': 'Sigraf',
  'MikroLED-muro': 'mikroled muro', 'LED-muro': 'led muro', 'mikroLED-o': 'mikroledo',
  'LED-oj': 'ledoj', 'LED': 'led', 'e-legilo': 'e legilo',
  'Andrée': 'Andre', 'Tretiakoff': 'Tretjakof', 'Braun': 'Braŭn', 'Philo': 'Fajlo',
  'Farnsworth': 'Farnsvort', 'Associated Press': 'Asoŝiejtid Pres',
  'Jingyu Lin': 'Ĝing ju Lin', 'Hongxing Jiang': 'Hong ŝing Ĝjang', 'Berkeley': 'Berkli',
  'Vicki': 'Viki', 'Colvin': 'Kolvin', 'Reiniger': 'Rajniger', 'Joseph': 'Ĝosef',
  'Ostoja-Kotkowski': 'Ostoja Kotkovski', 'Garmire': 'Garmajr', 'Dryer': 'Drajer',
  'Griffith': 'Grifit', 'Haunted Mansion': 'Hontid Menŝen', 'Disneyland': 'Dizniland',
  'Disney': 'Dizni', 'Toombs': 'Tumz', 'Barrett': 'Baret', 'Comiskey': 'Komiski',
  'Jacobson': 'Ĝejkobson', 'Media Lab': 'Midia Lab', 'Bell Laboratories': 'Bel Laboratoriz',
  'John Rogers': 'Ĝon Roĝers', 'Zhenan Bao': 'Ĝen an Baŭ', 'Bao': 'Baŭ', 'Susan': 'Suzan',
  'Hackwood': 'Hakvud', 'Gerardo': 'Ĝerardo', 'Centre for Science and Policy': 'Senter for Sajens end Polisi',
  'Paula Hammond': 'Paŭla Hamond', 'Dean': 'Din', 'DeLongchamp': 'De Longŝamp',
  'Valerie': 'Valeri', 'Thomas': 'Tomas', 'Elizabeth': 'Elizabet',
  'Downing': 'Daŭning', 'Science': 'Sajens', 'Dennis': 'Denis', 'Benyon': 'Benjon',
  'Mary Lou Jepsen': 'Meri Lu Ĝepsen', 'Electronic Visualization Laboratory': 'Elektronik Viĵualizejŝen Laboratori',
  'Carolina Cruz-Neira': 'Karolina Krus Nejra', 'Marie': 'Mari', 'Brittan': 'Britan',
  'Brown': 'Braŭn', 'Lewis': 'Luis', 'Stanford Research Institute': 'Stanford Riserĉ Institjut',
  'Akinwande': 'Akinvande', 'Honeywell': 'Hanivel', 'Velásquez-García': 'Velaskes Garsia',
  'Madame': 'Madam', 'Lanny Smoot': 'Leni Smut', 'Charles': 'Ĉarlz', 'Wheatstone': 'Vitston',
  'Harrison': 'Harison', 'View-Master': 'Vju Master', 'Kenneth Dunkley': 'Kenet Dankli',
  'Walter': 'Valter', 'Hess': 'Hes', 'Willis': 'Vilis', 'Black': 'Blek', 'White': 'Ŭajt',
  'Imitates': 'Imitejts', 'Sutherland': 'Saderlend', 'Sproull': 'Spraŭl', 'Achilefu': 'Aĉilefu',
  'Washington': 'Vaŝington',
  'Sachiko Kodama': 'Saĉiko Kodama', 'Minako Takeno': 'Minako Takeno',
  'Protrude, Flow': 'Protrud Floŭ', 'Amani Alkayyali': 'Amani Alkajali',
  'Jaylin Herskovitz': 'Ĝejlin Herskovic', 'UbiChromics': 'Jubikromiks',
  'Landsat': 'Landsat', 'Lotte': 'Lote',
};

const unit = ['', 'unu', 'du', 'tri', 'kvar', 'kvin', 'ses', 'sep', 'ok', 'naŭ'];
function number(n: number): string {
  if (n === 0) return 'nul';
  if (n < 10) return unit[n];
  if (n >= 10000) throw new Error('Check how to say ' + n);
  const size = n >= 1000 ? 1000 : n >= 100 ? 100 : 10;
  const leading = Math.floor(n / size);
  const factor = leading === 1 ? '' : unit[leading] + (size === 1000 ? ' ' : '');
  const place = size === 1000 ? 'mil' : size === 100 ? 'cent' : 'dek';
  return factor + place + (n % size ? ' ' + number(n % size) : '');
}

const lookup = Object.keys(names).sort((a, b) => b.length - a.length).map(k => k.replaceAll('.', '\\.')).join('|');
const terms = new RegExp('(?<!\\p{L})(' + lookup + ')(?!\\p{L})', 'gu');

export function pronounce(sentence: string): string {
  return sentence.replace(terms, term => names[term])
    .replace(/(\d+)(-aj|-oble)?/g, (_, digits, suffix) => number(Number(digits)) + (suffix?.slice(1) ?? ''))
    .replace(/ \(([^)]+)\)/g, ', $1,').replace(/,([.?!])/g, '$1');
}
