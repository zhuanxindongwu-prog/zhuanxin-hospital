import { editorialArticleCards } from './articleCatalog.js'

export const articleDirectoryIntro = '先查呼吸、心跳與就醫警訊，也可以深入閱讀疾病分期、檢查與治療。'

export const emergencyCare = {
  title: '這些情況請立即就近急診',
  description: '呼吸明顯費力、喘到無法躺下、舌頭或牙齦發紫，或突然昏倒時，請停止居家量測，直接就醫。',
  link: 'https://www.google.com/maps/search/?api=1&query=%E5%8B%95%E7%89%A9%E6%80%A5%E8%A8%BA',
  linkLabel: '查找附近動物急診'
}

export const quickCareAnswers = [
  {
    title: '怎麼數呼吸？',
    hint: '熟睡時看胸腹起伏',
    icon: 'bi-wind',
    answer: '等毛孩熟睡、沒有喘氣或呼嚕時，胸腹起伏一回算一次。數 30 秒再乘以 2，就是每分鐘呼吸次數。若持續比平常快，請聯絡主治獸醫師。',
    link: '/guides/breathing-difficulty',
    linkLabel: '看呼吸觀察指南',
    source: {
      name: '塔夫茨大學獸醫學院',
      url: 'https://vet.tufts.edu/foster-hospital-small-animals/specialty-services/cardiology/heartsmart/heart-disease-treatments/monitoring-heart-disease-treatment-home'
    }
  },
  {
    title: '怎麼量心跳？',
    hint: '安靜時輕觸左側胸口',
    icon: 'bi-heart-pulse',
    answer: '毛孩安靜休息時，把手輕放在左前腳手肘後方的胸壁，感到一下跳動算一次。數滿 60 秒，記下每分鐘心跳。若摸不清楚，可以請獸醫師示範。',
    link: '/guides/pet-arrhythmia',
    linkLabel: '看心跳與心律指南',
    source: {
      name: 'Animal Emergency Centre',
      url: 'https://www.emergencyvet.com.au/content/dam/pdfs/AEC%20First%20Aid%20Booklet_2023_Update_Online.pdf#page=26'
    }
  },
  {
    title: '可能是肺積水嗎？',
    hint: '咳嗽、喘氣與肺水腫警訊',
    icon: 'bi-lungs',
    answer: '咳嗽、喘氣或呼吸變快有多種原因，獸醫師會依症狀與檢查判斷是否有肺積水。若安靜時呼吸持續比平常快，請聯絡獸醫師。出現呼吸費力或無法躺下時，請立即就醫。',
    link: '/articles/media/dog-cough-pulmonary-edema-home-monitoring',
    linkLabel: '看肺積水警訊與就醫時機',
    source: {
      name: '塔夫茨大學獸醫學院',
      url: 'https://vet.tufts.edu/foster-hospital-small-animals/specialty-services/cardiology/heartsmart/heart-disease-symptoms/difficulty-breathing-dyspnea'
    }
  }
]

const cardsByLink = new Map(editorialArticleCards.map(card => [card.link, card]))

export const ownerCareGroups = [
  {
    title: '症狀與就醫',
    links: [
      '/guides/breathing-difficulty',
      '/articles/media/dog-cough-pulmonary-edema-home-monitoring',
      '/guides/dog-cough',
      '/guides/pet-syncope',
      '/guides/cat-hindlimb-emergency',
      '/articles/media/pet-fainting-first-aid',
      '/articles/pet-heart-disease-warning-signs',
      '/articles/pet-heart-disease-screening'
    ]
  },
  {
    title: '日常觀察與照護',
    links: [
      '/articles/dog-heart-disease-activity-assessment',
      '/guides/cardiac-medication',
      '/articles/media/dog-heart-medication-long-term',
      '/articles/dog-mmvd-stage-c-care',
      '/petvoice-guide',
      '/articles/media/petvoice-home-monitoring'
    ]
  }
].map(({ title, links }) => ({ title, cards: links.map(link => cardsByLink.get(link)).filter(Boolean) }))

const ownerCareLinks = new Set(ownerCareGroups.flatMap(group => group.cards.map(card => card.link)))
export const professionalArticles = editorialArticleCards.filter(card => !ownerCareLinks.has(card.link))
