const menu = document.querySelector('#menu');

const lists = [
  {
    name: 'メロンパン',
    price: 150,
    image: 'img/melonpan.jpg'
  },
  {
    name: 'クロワッサン',
    price: 200,
    image: 'img/kurowassan.jpg'
  },
  {
    name: 'カレーパン',
    price: 250,
    image: 'img/currypan.jpg'
  },
  {
    name: 'あんパン',
    price: 180,
    image: 'img/anpan.jpg'
  },
  {
    name: '食パン',
    price: 300,
    image: 'img/syokupan.jpg'
  },
  {
    name: 'ホットドッグ',
    price: 350,
    image: 'img/hotdog.jpg'
  },
  {
    name: 'サンドイッチ',
    price: 400,
    image: 'img/sandoichi.jpg'
  },
  {
    name: 'デニッシュ',
    price: 220,
    image: 'img/denish.jpg'
  },
  {
    name: 'ベーグル',
    price: 280,
    image: 'img/bagel.jpg'
  },
  {
    name: 'チョコレートパン',
    price: 230,
    image: 'img/chocolatepan.jpg'
  },
  {
    name: 'フランスパン',
    price: 320,
    image: 'img/francepan.jpg'
  },
  {
    name: 'ピザパン',
    price: 270,
    image: 'img/pizapan.jpg'
  },
];
for(let i = 0; i < lists.length; i++) {
  const {name,price,image} = lists[i];
  const content =`<div class="menu-item"><img src="${image}" alt="${name}" class="menu-image"><h3 class="menu-name">${name}</h3><p class="menu-price">価格: ${price}円</p></div>`;
  menu.insertAdjacentHTML('beforeend', content);
}
document.addEventListener('DOMContentLoaded', function() {
});