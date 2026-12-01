const base = import.meta.env.BASE_URL
const asset = (file) => `${base}images/${encodeURIComponent(file)}`

export const images = {
  hero: `${base}images/top_mv.jpg`,
  hero2: `${base}images/top_mv_2.jpg`,
  hero3: `${base}images/top_mv_3.jpg`,
  message: `${base}images/mv_message.jpg`,
  service: `${base}images/mv_service.jpg`,
  serviceEcommerce: [
    asset('Japanese E-Commerce Business Banner.png'),
    asset('ネット通販事業の日本風プロモーション.png'),
  ],
  serviceBuyback: [
    asset('出張買取サービスのご案内.png'),
    asset('Luxury Goods Pickup and Inspection.png'),
  ],
  company: `${base}images/mv_company.jpg`,
  contact: `${base}images/contact_mv.jpg`,
}

export const heroSlides = [images.hero, images.hero2, images.hero3]

export const navigation = [
  { to: '/', label: 'トップ', en: 'TOP', end: true },
  { to: '/news', label: 'お知らせ', en: 'NEWS' },
  { to: '/message', label: '代表挨拶', en: 'MESSAGE' },
  { to: '/service', label: '事業内容', en: 'SERVICE' },
  { to: '/company', label: '会社概要', en: 'COMPANY' },
  { to: '/contact', label: 'お問い合わせ', en: 'CONTACT' },
]

export const site = {
  name: '合同会社アップス',
  nameEn: 'UPS LLC',
  tel: '080-9351-0137',
  telHref: 'tel:08093510137',
  hours: '営業時間 9:00〜18:00（土日祝日を除く）',
  representative: '雪丸勇貴',
  representativeTitle: '代表社員',

  // TODO: 公開前に実際の住所・郵便番号に変更してください。
  postal: '〒211-0004',
  address: '神奈川県川崎市中原区新丸子東二丁目896番46号 エストゥルース武蔵小杉603',

  // Googleマップの埋め込みURL（住所から自動生成）
  mapEmbedUrl:
    'https://www.google.com/maps?q=%E7%A5%9E%E5%A5%88%E5%B7%9D%E7%9C%8C%E5%B7%9D%E5%B4%8E%E5%B8%82%E4%B8%AD%E5%8E%9F%E5%8C%BA%E6%96%B0%E4%B8%B8%E5%AD%90%E6%9D%B1%E4%BA%8C%E4%B8%81%E7%9B%AE896%E7%95%AA46%E5%8F%B7%20%E3%82%A8%E3%82%B9%E3%83%88%E3%82%A5%E3%83%AB%E3%83%BC%E3%82%B9%E6%AD%A6%E8%94%B5%E5%B0%8F%E6%9D%89603&z=16&hl=ja&output=embed',

  // TODO: Formspree などの送信先URLを設定するとフォームが実際に送信されます。
  // 例: 'https://formspree.io/f/xxxxxxx'
  formEndpoint: '',

  news: [
    {
      date: '2026.10.19',
      datetime: '2026-10-19',
      category: 'お知らせ',
      title: 'Webサイトを公開しました。',
    },
  ],

  message: {
    title: '暮らしに寄り添い、信頼される会社でありたい',
    paragraphs: [
      '合同会社アップスのホームページをご覧いただき、ありがとうございます。代表社員の雪丸勇貴と申します。',
      '当社は、お客様の毎日の暮らしに安心と快適をお届けすることを使命として設立いたしました。時代やライフスタイルの変化を捉え、品質と信頼性を大切にしながら、一人ひとりのお客様に寄り添うサービスを提供してまいります。',
      'これからも誠実な事業運営を心がけ、地域社会やお取引先様との信頼関係を大切にしながら、社会に貢献できる企業を目指してまいります。今後とも変わらぬご支援を賜りますようお願い申し上げます。',
    ],
  },

  service: {
    heading: '合同会社アップスが手がけること',
    lead: '合同会社アップスは、ネット通販事業・出張買取事業を通じて、\nお客様のくらしをサポートする事業活動を行なっております。',
    cards: [
      {
        title: 'ネット通販事業',
        images: images.serviceEcommerce,
        points: [
          '自社ECサイトによる商品の企画・販売',
          'ECモール（Amazon・楽天等）を利用した商品の販売',
          'インターネットを利用した国内外商品の通信販売',
        ],
      },
      {
        title: '出張買取事業',
        images: images.serviceBuyback,
        points: [
          'ご自宅・事務所までお伺いする出張買取',
          '家具・家電・ブランド品など幅広いジャンルに対応',
          '査定から買取までスピーディーに対応',
        ],
      },
    ],
  },

  company: [
    { label: '会社名', value: '合同会社アップス' },
    { label: '代表者', value: '代表社員 雪丸勇貴' },
    { label: '所在地', value: '〒211-0004\n神奈川県川崎市中原区新丸子東二丁目896番46号 エストゥルース武蔵小杉603' },
    { label: '電話番号', value: '080-9351-0137' },
    { label: '事業内容', value: 'ネット通販事業・出張買取事業' },
  ],
}
