const fs = require('fs');

const constantsPath = './src/constants.ts';
let text = fs.readFileSync(constantsPath, 'utf8');

const replacements = [
    ["icon: 'Scroll'", "icon: '📜'"],
    ["icon: 'Ruler'", "icon: '📏'"],
    ["icon: 'Heart'", "icon: '❤️'"],
    ["icon: 'BookOpen'", "icon: '📖'"],
    ["icon: 'FlaskConical'", "icon: '⚗️'"],
    ["icon: 'Feather'", "icon: '🪶'"],
    ["icon: 'Wrench'", "icon: '🔧'"],
    ["icon: 'Hash'", "icon: '#️⃣'"],
    ["icon: 'Sun'", "icon: '☀️'"],
    ["icon: 'Zap'", "icon: '⚡'"],
    ["icon: 'Sprout'", "icon: '🌱'"],
    ["icon: 'ShieldCheck'", "icon: '🔰'"],
    ["icon: 'Music'", "icon: '🎵'"],
    ["icon: 'Palette'", "icon: '🎨'"],
    ["icon: 'Droplet'", "icon: '💧'"],
    ["icon: 'Leaf'", "icon: '🍃'"],
    ["icon: 'Crosshair'", "icon: '🎯'"],
    ["icon: 'Globe'", "icon: '🌍'"],
    ["icon: 'Sword'", "icon: '🗡️'"],
];

for (let [oldVal, newVal] of replacements) {
    text = text.replace(new RegExp(oldVal, 'g'), newVal);
}

// Just in case some missing:
text = text.replace(/icon: 'potion-1'/g, "icon: '🧪'");

fs.writeFileSync(constantsPath, text);
console.log('Updated constants icon emojis');
