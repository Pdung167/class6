const fs = require('fs');

const appPath = './src/App.tsx';
let text = fs.readFileSync(appPath, 'utf8');

// Remove getIconForSlot
text = text.replace(/export const getIconForSlot = \(slot\?: string\) => \{[\s\S]*?\};\n/g, '');

text = text.replace(/\{getIconForSlot\(itemData\?\.slot\)\}/g, '{iconEmoji}');
text = text.replace(/\{getIconForSlot\(item\.slot\)\}/g, '{item.icon}');
text = text.replace(/\{getIconForSlot\(ITEMS\[s\.itemId\]\?\.slot\)\}/g, '{ITEMS[s.itemId]?.icon}');
text = text.replace(/\{getIconForSlot\(bItem\.slot\)\}/g, '{bItem.icon}');

fs.writeFileSync(appPath, text);
console.log('App.tsx updated');
