// Synthetic concept assortment for the isolated prelaunch preview. Not retailer stock.
const colours = [
 ['Ink','#292d33'],['Bone','#ded7c9'],['Sage','#84917b'],['Cobalt','#4766a0'],['Cherry','#9b3948'],
 ['Chocolate','#654c42'],['Lavender','#aaa0be'],['Slate','#75838a'],['Butter','#d8bf78'],['Forest','#3a5a47'],
];
const lines = [
 ['Oversized tees','Night Shift Graphic Tee','tee',549,'Relaxed silhouette · graphic concept'],
 ['Hoodies','After Hours Hoodie','hoodie',999,'Drop shoulder · layering concept'],
 ['Cargo trousers','Utility Cargo Trouser','cargo',1199,'Utility pockets · relaxed cut'],
 ['Denim','Wide Leg Denim','denim',1299,'Wide-leg silhouette · five-pocket concept'],
 ['Sneakers','Everyday Court Sneaker','sneaker',1599,'Unbranded court-inspired design'],
 ['Chains','Studio Link Chain','chain',349,'Metal-finish accessory concept'],
 ['Bracelets','Orbit Bead Bracelet','bracelet',249,'Beaded accessory concept'],
 ['Caps','Off Duty Cap','cap',399,'Curved peak · embroidered concept'],
 ['Shirts','Weekend Boxy Shirt','shirt',799,'Boxy silhouette · short-sleeve concept'],
 ['Vests','Courtside Vest','vest',399,'Sleeveless sports-inspired design'],
 ['Sweatshirts','Campus Crew Sweatshirt','sweatshirt',899,'Crew neckline · relaxed concept'],
 ['Jackets','Varsity Club Jacket','jacket',1699,'Contrast sleeves · collegiate concept'],
 ['Jerseys','City League Jersey','jersey',699,'Sports-inspired graphic concept'],
 ['Shorts','Transit Cargo Short','shorts',699,'Relaxed utility design'],
 ['Bags','Daily Crossbody Bag','bag',599,'Compact silhouette · adjustable strap concept'],
 ['Long sleeves','Studio Long Sleeve','longsleeve',649,'Relaxed long-sleeve graphic design'],
];
export const categories = lines.map(([category]) => category);
export const conceptProducts = colours.flatMap(([colour,hex], colourIndex) =>
 lines.map(([category,title,kind,price,description],lineIndex) => ({
   id: 'CONCEPT-' + String(colourIndex * lines.length + lineIndex + 1).padStart(3,'0'),
   name: colour + ' ' + title,
   category, kind, colour, hex, price, description,
   sizes: ['chain','bracelet','bag','cap'].includes(kind) ? ['One size'] : kind === 'sneaker' ? ['UK 6','UK 7','UK 8','UK 9','UK 10'] : ['S','M','L','XL','XXL'],
   source: 'concept', purchasable: false,
 })));
