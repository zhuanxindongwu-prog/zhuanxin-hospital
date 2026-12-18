import { dogDiureticsArticle } from './dogDiureticsArticle.js'
import { dogMmvdMedicationSafetyArticle } from './dogMmvdMedicationSafetyArticle.js'
import { dogSyncopeSeizureArticle } from './dogSyncopeSeizureArticle.js'
import { dogOrthopneaEmergencyArticle } from './dogOrthopneaEmergencyArticle.js'
import { november2026Articles } from './november2026Articles.js'
import { frontlineHealthObserversArticle } from './frontlineHealthObserversArticle.js'
import { highRiskPetGroomingSafetyArticle } from './highRiskPetGroomingSafetyArticle.js'

const reviewer = {
  name: '專心動物醫院醫療團隊',
  title: '犬貓心臟專科醫療團隊',
  path: '/services/veterinary-cardiology'
}

export const getArticlePath = (article) => article.path || `/articles/media/${article.slug}`

const defaultRelatedLinks = [
  { title: '犬貓心臟專科服務', path: '/services/veterinary-cardiology' },
  { title: '犬貓心臟超音波', path: '/services/echocardiography' },
  { title: '專心犬貓心臟病照護秘笈', path: '/articles' }
]

export const careArticles = [
  ...november2026Articles,
  dogOrthopneaEmergencyArticle,
  dogSyncopeSeizureArticle,
  dogMmvdMedicationSafetyArticle,
  dogDiureticsArticle,
  frontlineHealthObserversArticle,
  highRiskPetGroomingSafetyArticle,
  {
    slug: 'dog-mmvd-nonlinear-progression-chordal-rupture',
    path: '/articles/dog-mmvd-nonlinear-progression-chordal-rupture',
    category: '心臟疾病',
    label: '專心心臟科衛教',
    sourceType: 'care',
    date: '2026-08-25',
    updatedDate: '2026-08-25',
    title: '為什麼 MMVD 不一定從 B1、B2 到 C 線性進展？從瓣膜退化、腱索斷裂到急性肺水腫',
    description:
      'MMVD 並非總是由 B1、B2 到 C 緩慢進展。認識瓣膜與腱索退化、急性腱索斷裂、嚴重二尖瓣逆流與肺水腫之間的關係。',
    image: '/imgs/guides/mmvd-nonlinear-progression-art.webp',
    imageCaption: '',
    imageCredit: 'AI 輔助繪製｜衛教示意圖，非實際病例或診斷影像',
    reviewer,
    tags: ['MMVD', 'B1', 'B2', '腱索斷裂', '二尖瓣逆流', '急性肺水腫', '犬心臟病'],
    intro:
      'Stage B1 代表目前尚未出現符合 B2 標準的明顯心臟重塑，不代表二尖瓣與腱索仍是正常組織。ACVIM 分期是重要的臨床地圖，但它描述的是當下表型、心臟重塑與是否發生充血性心衰竭，並不是瓣膜與腱索機械強度的直接測量。',
    highlights: [
      'MMVD 是整個二尖瓣裝置的退化性疾病，不只是瓣膜變厚。',
      '同屬 Stage B1 的犬，瓣膜病變、逆流程度、腱索狀態與未來風險仍可能不同。',
      '多數 MMVD 會慢性進展，但急性腱索斷裂可能在短時間內造成嚴重二尖瓣逆流與肺水腫。',
      '緊迫會改變心血管生理，但目前沒有證據證明洗澡、逛街等單一事件會直接造成腱索斷裂。'
    ],
    pathway: [
      { title: '退化性腱索', term: 'Degenerative chordae' },
      { title: '急性腱索斷裂', term: 'Acute chordal rupture' },
      { title: '飄動瓣葉', term: 'Flail leaflet' },
      { title: '急性嚴重二尖瓣逆流', term: 'Acute severe MR' },
      { title: '左心房壓急升', term: 'Left atrial pressure' },
      { title: '肺靜脈壓升高', term: 'Pulmonary venous pressure' },
      { title: '心因性肺水腫', term: 'Cardiogenic pulmonary edema' }
    ],
    evidenceBoundary: [
      {
        label: '已知',
        title: '瓣膜與腱索會發生退化',
        text: 'MMVD 會造成二尖瓣裝置與腱索的結構、細胞外基質及生物力學改變；急性腱索斷裂是已知併發症。'
      },
      {
        label: '合理機轉',
        title: '劇烈緊迫會改變心臟負荷',
        text: '交感神經活化可能改變心率、血壓、心肌收縮力與負荷條件；在退化腱索上是否影響斷裂時點，具有生物力學合理性。'
      },
      {
        label: '尚未證實',
        title: '不能把時間先後當成因果',
        text: '目前沒有研究證明洗澡、逛百貨或特定日常事件會直接造成犬隻腱索斷裂，也無法據此估算個別風險。'
      }
    ],
    pullQuote: {
      title: 'ACVIM 分期是地圖，不是水晶球',
      text: '分期能協助判斷心臟是否擴大、是否曾發生心衰竭，以及是否進入有證據支持治療的階段；它不能直接測量某條腱索還能承受多少壓力，也無法預測斷裂發生的日期。'
    },
    sections: [
      {
        title: 'MMVD 真正退化的，不只有「瓣膜變厚」',
        paragraphs: [
          '正常的二尖瓣裝置是一套完整結構，包括瓣葉、腱索、乳突肌與左心室。腱索的功能，是在心室收縮時限制瓣葉向左心房翻動，讓血液維持正確方向。',
          'MMVD 發生後，病變不只是年齡增加造成的瓣膜增厚。研究顯示，瓣膜與腱索都可能出現細胞外基質重塑、膠原纖維排列失序與生物力學改變。因此，更準確的理解是：MMVD 是整個二尖瓣裝置的退化性疾病。'
        ]
      },
      {
        title: 'Stage B1 到底代表什麼？',
        paragraphs: [
          '依 2019 ACVIM MMVD 共識指南，Stage B 犬已存在結構性心臟疾病，但尚未發生充血性心衰竭。B1 與 B2 的主要臨床差異之一，是是否已出現符合標準的心臟擴大與重塑。',
          '所以 B1 應理解為「已存在 MMVD，但尚未出現符合 B2 標準的心臟重塑」，而不是瓣膜與腱索仍完全正常。更細緻的超音波嚴重度評估也顯示，同一 ACVIM stage 內仍可能存在不同程度的二尖瓣閉鎖不全。'
        ]
      },
      {
        title: '慢性進展是常態，卻不是唯一途徑',
        paragraphs: [
          '多數 MMVD 確實呈慢性進展。隨著二尖瓣逆流增加，左心房與左心室逐漸承受容量負荷並發生心臟重塑，形成飼主最熟悉的 B1、B2 到 C 期病程。',
          '但 MMVD 也可能出現機械性併發症。當退化腱索急性斷裂，瓣葉失去支撐而形成飄動瓣葉，二尖瓣逆流可能在短時間內突然加劇，左心房與肺靜脈壓力隨之上升，最終形成心因性肺水腫。'
        ]
      },
      {
        title: '為什麼急性腱索斷裂時，心臟可能還沒有很大？',
        paragraphs: [
          '慢性二尖瓣逆流發生時，左心房與左心室有時間逐步擴大以適應容量負荷；急性嚴重二尖瓣逆流則可能在結構尚未完成慢性重塑前，就先讓左心房壓力迅速升高。',
          '因此，理論與臨床上都可能看到心臟尚未呈現典型巨大左心房，卻已出現嚴重肺水腫。2025 年一篇單中心回溯性 TEER 病例系列中，20 隻犬裡有 2 隻 Stage C 犬沒有左心擴大的證據，但超音波顯示急性腱索斷裂與嚴重二尖瓣逆流。這是小型病例系列的觀察，不能用來推估所有 MMVD 犬的發生率。'
        ]
      },
      {
        title: 'Stress 會不會造成腱索斷裂？',
        paragraphs: [
          '這個問題需要區分「已知事實」、「合理機轉」與「尚未證實的因果」。已知 MMVD 會造成瓣膜與腱索退化；犬隻在陌生醫療環境中，即使沒有運動，也可能出現血壓、脈搏與喘氣等生理變化。',
          '然而，目前沒有研究證明洗澡、逛百貨或某種特定緊迫事件會直接造成腱索斷裂，也沒有足夠資料計算風險增加多少。事件發生在先後時間上接近，不等於兩者已有因果關係。'
        ]
      },
      {
        title: '為什麼仍建議避免沒有必要的劇烈緊迫？',
        paragraphs: [
          '風險管理可同時考量既存病理基礎與可能改變負荷的生理條件。恐懼、掙扎與高度興奮造成的交感神經活化，可能改變心率、血壓、收縮力與心臟負荷。',
          '在已發生退化性弱化的腱索上，突然增加機械或血流動力學負荷是否影響斷裂時點，在生物力學上具有合理性；但「具有合理機轉」不等於「臨床上已證明因果」。這條證據界線不應被省略。'
        ]
      },
      {
        title: '這會如何改變 B1 犬的生活管理？',
        paragraphs: [
          '把 B1 理解成完全沒有風險，或把 MMVD 理解成隨時會斷腱索，都是過度簡化。前者可能忽略追蹤，後者則可能讓毛孩失去正常活動與生活品質。',
          '較符合現有證據的做法，是讓 B1 犬維持正常、有品質的生活，同時知道牠已存在退化性瓣膜疾病。飼主不需要全面禁止散步、洗澡或外出，但可避免長時間、劇烈且沒有必要的生理緊迫，並依主治獸醫師建議追蹤。'
        ],
        media: [
          {
            type: 'image',
            src: '/imgs/guides/mmvd-quality-of-life.webp',
            title: '正常外出仍可保有生活品質',
            alt: '兩隻白色小型犬平靜坐在寵物推車中，呈現心臟病犬仍可維持合宜的外出生活',
            width: 1400,
            height: 1050,
            featured: true
          },
          {
            type: 'image',
            src: '/imgs/guides/mmvd-individual-care.webp',
            title: '照護方式應依每隻狗狗調整',
            alt: '飼主將小型犬抱入推車，旁邊兩隻狗狗平靜等待，呈現不同個體對照護情境的反應',
            width: 1400,
            height: 1050
          },
          {
            type: 'image',
            src: '/imgs/guides/mmvd-calm-rest.webp',
            title: '平靜休息時觀察呼吸與狀態',
            alt: '小型犬放鬆躺在床上休息，適合觀察安靜時呼吸與整體狀態',
            width: 1400,
            height: 1050
          },
          {
            type: 'video',
            src: '/videos/mmvd-calm-daily-care.mp4',
            poster: '/imgs/guides/mmvd-calm-daily-care-poster.webp',
            title: '平靜接受日常照護',
            alt: '狗狗放鬆躺下接受日常理毛照護',
            width: 1200,
            height: 675
          }
        ]
      },
      {
        title: '完整評估不能只看一個 Stage',
        paragraphs: [
          'ACVIM stage 能回答現在是否有心臟擴大、是否已發生充血性心衰竭，以及是否進入有證據支持開始治療的階段；它無法獨立描述每條腱索的機械狀態。',
          '完整的 MMVD 評估仍需整合疾病分期、二尖瓣逆流嚴重度、瓣膜與腱索形態、左心房與左心室重塑、臨床症狀，以及多次檢查與居家觀察形成的縱向趨勢。'
        ]
      },
      {
        title: '專心心臟科觀點',
        paragraphs: [
          'MMVD 是慢性退化性疾病，但慢性疾病不代表每一個臨床事件都會慢慢發生。結構的長期退化，可能在某一天以急性腱索斷裂與肺水腫呈現。',
          '專科照護的目標，不是因為診斷心臟病就拿走狗狗所有快樂，也不是因為「還只是 B1」便忽略個體差異。真正重要的是在疾病風險、個別病程與生活品質之間取得平衡。'
        ]
      }
    ],
    faqs: [
      {
        question: 'Stage B1 是否代表狗狗的心臟完全沒有危險？',
        answer: '不是。B1 代表已存在 MMVD，但尚未達到 B2 的心臟擴大標準，也尚未發生心衰竭。瓣膜與腱索仍可能已有退化，因此需要依醫師建議定期追蹤。'
      },
      {
        question: 'MMVD 會不經過 B2 就直接出現 Stage C 肺水腫嗎？',
        answer: '多數犬會慢性進展，但急性腱索斷裂可能讓嚴重二尖瓣逆流與左心房壓在短時間內上升，少數病例可在未呈現典型左心擴大時出現心衰竭。仍需由心臟超音波、胸腔影像與臨床狀態確認。'
      },
      {
        question: '洗澡、外出或緊張會造成腱索斷裂嗎？',
        answer: '目前沒有研究能證明這些單一事件會直接造成腱索斷裂。緊迫可能改變心率與血壓，但合理機轉不等於已證實因果，不應因而全面限制正常生活。'
      },
      {
        question: '哪些變化可能是急性肺水腫警訊？',
        answer: '熟睡或安靜時呼吸持續明顯變快、呼吸費力、無法平躺、精神快速下降、黏膜顏色異常或昏厥，都需要儘快就醫；若已出現呼吸困難，應立即急診。'
      },
      {
        question: 'B1 犬需要禁止散步、洗澡或外出嗎？',
        answer: '通常不需要全面禁止。應維持適度活動與生活品質，避免過熱、長時間劇烈掙扎及不必要的高度緊迫，並依每隻犬的病情與主治獸醫師建議調整。'
      }
    ],
    relatedLinks: [
      { title: '狗狗 MMVD 二尖瓣黏液樣變性完整指南', path: '/topics/mmvd' },
      { title: '狗狗 MMVD Stage C 心衰竭照護重點', path: '/articles/dog-mmvd-stage-c-care' },
      { title: '犬貓心臟超音波', path: '/services/echocardiography' },
      { title: '犬貓心臟專科服務', path: '/services/veterinary-cardiology' }
    ],
    sources: [
      {
        publisher: 'Journal of Veterinary Internal Medicine',
        date: '2019',
        title: 'ACVIM consensus guidelines for the diagnosis and treatment of myxomatous mitral valve disease in dogs',
        url: 'https://pubmed.ncbi.nlm.nih.gov/30974015/'
      },
      {
        publisher: 'Animals',
        date: '2021',
        title: 'Biomechanical-Structural Correlation of Chordae tendineae in Animal Models: A Pilot Study',
        url: 'https://pubmed.ncbi.nlm.nih.gov/34199922/'
      },
      {
        publisher: 'BMC Veterinary Research',
        date: '2025',
        title: 'Reverse impact of chordae tendineae structural changes on its biomechanical properties as a part of pathogenesis in canine MMVD',
        url: 'https://pubmed.ncbi.nlm.nih.gov/40001111/'
      },
      {
        publisher: 'Veterinary Research Communications',
        date: '2025',
        title: 'Histopathological and immunohistochemical characteristics of chordae tendineae affected by degenerative processes in canine MMVD',
        url: 'https://pubmed.ncbi.nlm.nih.gov/40327166/'
      },
      {
        publisher: 'Journal of Veterinary Internal Medicine',
        date: '2021',
        title: 'The Mitral INsufficiency Echocardiographic score: A severity classification of myxomatous mitral valve disease in dogs',
        url: 'https://pubmed.ncbi.nlm.nih.gov/33951235/'
      },
      {
        publisher: 'Journal of Veterinary Internal Medicine',
        date: '2025',
        title: 'Retrospective Evaluation of Transcatheter Edge-To-Edge Mitral Valve Repair in Dogs With Myxomatous Mitral Valve Disease',
        url: 'https://onlinelibrary.wiley.com/doi/10.1111/jvim.70156'
      },
      {
        publisher: 'Journal of the American Veterinary Medical Association',
        date: '2015',
        title: 'Evaluation of the effects of hospital visit stress on physiologic parameters in dogs',
        url: 'https://pubmed.ncbi.nlm.nih.gov/25554937/'
      }
    ],
    disclaimer:
      '本文為一般犬隻心臟疾病衛教資訊，不能取代個別犬隻的心臟超音波、胸腔影像、臨床診斷與主治獸醫師判斷。若毛孩出現呼吸困難、黏膜顏色異常、昏厥或精神快速惡化，請立即就醫。'
  },
  {
    slug: 'complete-veterinary-cardiac-examination',
    category: '心臟檢查',
    label: 'Facebook Care Guide',
    date: '2026-06-15',
    sourceDate: '2025-02-10',
    title: '犬貓心臟檢查為什麼需要時間？不能只做心臟超音波嗎？',
    description: '完整心臟評估不只看心臟超音波，還需整合問診、理學檢查、心電圖、影像與常見共病。',
    image: '/imgs/care/complete-cardiac-exam.jpg',
    imageCaption: '',
    imageCredit: 'AI 輔助繪製｜衛教示意圖，非實際病例或診斷影像',
    reviewer,
    intro: '心臟超音波能觀察心臟結構與血流，但單一檢查無法回答所有問題。完整評估需要從毛孩在家的變化開始，逐步整合不同檢查結果。',
    highlights: [
      '詳細問診能協助醫師理解症狀出現的時間、頻率與誘發情境。',
      '心臟超音波、心電圖與胸腔影像各自回答不同問題，不能互相完全取代。',
      '心臟病常與呼吸道、腎臟、內分泌或其他慢性疾病同時存在。'
    ],
    sections: [
      {
        title: '為什麼問診與檢查需要時間？',
        paragraphs: [
          '咳嗽、喘、昏倒、活動力下降等症狀可能來自不同系統。醫師需要了解毛孩的年齡、品種、既往病史、目前用藥與症狀發生情境，才能選擇合適的檢查方向。',
          '飼主若能提供在家拍攝的影片、近期檢查報告、用藥清單與睡眠呼吸紀錄，通常能讓判斷更完整。'
        ]
      },
      {
        title: '心臟超音波與心電圖看的是不同事情',
        paragraphs: [
          '心臟超音波主要評估瓣膜、心房心室大小、心肌功能與血流；心電圖則用來判讀心跳節律與傳導問題。有些心律不整在心臟結構尚未明顯改變時就可能出現。',
          '依臨床需要，醫師也可能安排胸腔 X 光、血壓、血液檢查或較長時間的 Holter 心電圖監測。'
        ]
      },
      {
        title: '心臟專科也需要理解常見共病',
        paragraphs: [
          '心臟病毛孩可能同時有呼吸道、腎臟、內分泌或腫瘤問題。治療與用藥選擇需要考量整體狀態，而不是只看單一心臟數值。',
          '完整檢查的目的，是確認真正影響毛孩生活品質與風險的原因，並建立後續追蹤基準。'
        ]
      }
    ],
    sources: [{ publisher: '專心動物醫院 Facebook', date: '2025-02-10', title: '洪大師解惑篇：完整的心臟檢查為什麼要看那麼久？', url: 'https://www.facebook.com/share/v/1EmqH2C2jJ/' }],
    relatedLinks: [
      { title: '犬貓心臟超音波', path: '/services/echocardiography' },
      { title: '犬貓心臟專科服務', path: '/services/veterinary-cardiology' },
      { title: '犬貓心臟病大哉問', path: '/articles/pet-heart-disease-warning-signs' }
    ]
  },
  {
    slug: 'young-dog-bradyarrhythmia-ecg-case',
    category: '心律不整',
    label: 'Facebook Care Guide',
    date: '2026-06-15',
    sourceDate: '2024-08-06',
    title: '一歲狗狗看起來健康，為什麼仍需要心電圖？',
    description: '從年輕柴犬圓圓的案例，理解無症狀心律不整、房室傳導阻滯與完整心臟檢查的重要性。',
    image: '/imgs/articles-watercolor/young-dog-bradyarrhythmia-ecg-case.webp',
    updatedDate: '2026-09-22',
    imageCaption: '',
    imageCredit: 'AI 輔助繪製｜衛教示意圖，非實際病例或診斷影像',
    reviewer,
    relatedLinks: defaultRelatedLinks,
    intro: '一歲柴犬圓圓平時沒有明顯症狀，卻在麻醉後出現心跳過慢而中止手術。後續檢查發現重要的心律與傳導異常。',
    highlights: [
      '看起來健康、不代表心臟節律一定正常。',
      '心電圖可發現心臟超音波無法直接診斷的節律與傳導問題。',
      '治療決策需共同考量症狀、風險、追蹤結果與家庭可負擔的照護方式。'
    ],
    sections: [
      {
        title: '麻醉時發現不尋常的慢心跳',
        paragraphs: [
          '圓圓原本準備接受節育手術，麻醉後卻發現心律過慢，因此中止手術並轉診評估。門診聽診發現心跳不規律，心電圖進一步顯示竇性心律不整與第二型二級房室傳導阻滯。',
          '血液、電解質與腹腔影像沒有發現足以解釋慢心跳的明顯系統性原因，心臟超音波則顯示四個腔室擴大。'
        ]
      },
      {
        title: '為什麼心電圖不能省略？',
        paragraphs: [
          '心臟超音波用於觀察結構與功能；心電圖則記錄心臟電氣活動。部分心律不整可能先於明顯結構變化發生，因此完整心臟評估通常需要兩者互相補充。',
          '若毛孩曾昏倒、虛弱、心跳過慢或心律不規則，醫師可能進一步建議長時間心電圖監測。'
        ]
      },
      {
        title: '追蹤與共享醫療決策',
        paragraphs: [
          '嚴重慢速心律不整可能造成虛弱、昏倒或其他風險，部分個案需評估心律調節器。是否介入治療，需依症狀、檢查結果與家庭情況共同討論。',
          '居家可協助記錄呼吸、心跳與精神活動狀態，並依醫師建議定期回診追蹤。'
        ]
      }
    ],
    sources: [{ publisher: '專心動物醫院 Facebook', date: '2024-08-06', title: '一歲圓圓的故事：心電圖檢查很重要', url: 'https://www.facebook.com/share/p/1EHgZJ2wfJ/' }]
  },
  {
    slug: 'dog-cough-heart-disease-guide',
    category: '常見警訊',
    label: 'Facebook Care Guide',
    date: '2026-06-15',
    title: '狗狗咳嗽就是心臟病嗎？從咳嗽型態判斷就醫時機',
    description: '狗狗咳嗽可能與心臟、氣管或呼吸道有關，需搭配呼吸狀態、發作情境與檢查才能判斷。',
    image: '/imgs/articles-watercolor/dog-cough-heart-disease-guide.webp',
    updatedDate: '2026-09-22',
    imageCaption: '',
    imageCredit: 'AI 輔助繪製｜衛教示意圖，非實際病例或診斷影像',
    reviewer,
    relatedLinks: defaultRelatedLinks,
    intro: '咳嗽是犬隻常見症狀，但不能只靠聲音判斷是否來自心臟。年齡、品種、發作時間、呼吸狀態與影像檢查都很重要。',
    highlights: [
      '咳嗽不一定等於心臟病，氣管與呼吸道疾病也很常見。',
      '睡眠或安靜時呼吸持續變快，比單純咳嗽更需要警覺心衰竭風險。',
      '拍攝咳嗽影片並記錄誘發情境，可幫助醫師判讀。'
    ],
    sections: [
      {
        title: '先記錄咳嗽什麼時候發生',
        paragraphs: [
          '請留意咳嗽是在興奮、喝水、牽繩拉扯、運動後、夜間或清晨發生，並記錄頻率、持續時間與是否伴隨喘氣。不同情境可能提示不同原因。',
          '就醫前若能拍攝完整發作影片，通常比口頭模仿咳嗽聲更能提供判斷線索。'
        ]
      },
      {
        title: '哪些變化需要儘快就醫？',
        paragraphs: [
          '若咳嗽同時伴隨休息時呼吸變快、呼吸費力、無法平躺、活動力明顯下降、舌頭黏膜顏色異常或昏倒，應儘快就醫。',
          '已確診心臟病的毛孩，可依醫師建議記錄睡眠呼吸速率，觀察是否持續偏離原本基準。'
        ]
      },
      {
        title: '需要哪些檢查？',
        paragraphs: [
          '醫師會依問診與理學檢查結果，評估是否需要胸腔 X 光、心臟超音波、心電圖或其他呼吸道檢查。',
          '找出咳嗽原因後，才能避免把所有咳嗽都當作心臟問題，或錯過真正需要處理的心臟風險。'
        ]
      }
    ],
    sources: [{ publisher: '專心動物醫院 Facebook', date: '', title: '秒懂狗狗咳嗽是不是因為心臟病', url: 'https://www.facebook.com/share/v/18pzNUJjSb/' }]
  },
  {
    slug: 'feline-transient-myocardial-thickening',
    category: '貓咪心臟疾病',
    label: 'Facebook Care Guide',
    date: '2026-06-15',
    sourceDate: '2023-01-16',
    title: '貓暫時性心肌肥厚症 TMT：看起來像 HCM，卻可能逐步恢復',
    description: '認識貓暫時性心肌肥厚症、術後緊迫與急性肺積水，以及為什麼需要長期心臟超音波追蹤。',
    image: '/imgs/articles-watercolor/feline-transient-myocardial-thickening.webp',
    updatedDate: '2026-09-22',
    imageCaption: '',
    imageCredit: 'AI 輔助繪製｜衛教示意圖，非實際病例或診斷影像',
    reviewer,
    relatedLinks: defaultRelatedLinks,
    intro: '貓暫時性心肌肥厚症並不常見，急性發作時的症狀與影像可能很像肥厚性心肌病造成的鬱血性心衰竭。',
    highlights: [
      'TMT 可能在麻醉、手術或其他緊迫事件後急性發生。',
      '急性期可能出現嚴重肺積水，需要及時治療。',
      '即使後續恢復正常，仍需依醫師建議追蹤。'
    ],
    sections: [
      {
        title: '慢慢在術後出現嚴重肺積水',
        paragraphs: [
          '布偶貓慢慢在六個月大接受結紮手術後，出現嚴重肺積水。當時的品種、臨床症狀與影像表現，都像肥厚性心肌病引起的鬱血性心衰竭。',
          '急診醫療團隊穩定急性心衰竭後，後續心臟檢查顯示心房逐漸縮小，停藥後多年追蹤仍維持正常。'
        ]
      },
      {
        title: 'TMT 與 HCM 為什麼需要追蹤區分？',
        paragraphs: [
          '兩者在急性期可能有相似表現，但病程與後續治療安排不同。醫師需要透過病史、影像變化與多次心臟超音波追蹤判斷。',
          '術前心臟檢查能評估當下狀態，但TMT經常是緊迫後才急性發生，即使在術前做過完整心臟檢查心臟完全正常，也無法預期TMT的發生。'
        ]
      },
      {
        title: '降低貓咪緊迫並觀察呼吸',
        paragraphs: [
          '貓咪很會隱藏不適。若出現張嘴呼吸、呼吸費力、休息時呼吸持續變快或明顯精神不佳，應儘快就醫。',
          '就醫與住院期間可和醫療團隊討論降低緊迫的方式，回家後則依指示追蹤呼吸與用藥反應。'
        ]
      }
    ],
    sources: [
      { publisher: '專心動物醫院 Facebook', date: '2023-01-16', title: '貓暫時性心肌肥厚症案例', url: 'https://www.facebook.com/share/p/17UmPTwTfw/' },
      { publisher: 'Journal of Veterinary Internal Medicine', date: '2018', title: 'Transient myocardial thickening in cats', url: 'https://onlinelibrary.wiley.com/doi/10.1111/jvim.14897' }
    ]
  },
  {
    slug: 'euthyroid-sick-syndrome-heart-disease',
    category: '治療與照護',
    label: 'Facebook Care Guide',
    date: '2026-06-15',
    sourceDate: '2022-05-13',
    title: '總甲狀腺素偏低就要補充嗎？心臟病犬的非甲狀腺性病態症候群',
    description: 'TT4 偏低不一定代表原發性甲狀腺低下症；對心臟病犬而言，補充甲狀腺素前更需要完整評估。',
    image: '/imgs/articles-watercolor/euthyroid-sick-syndrome-heart-disease.webp',
    updatedDate: '2026-09-22',
    imageCaption: '',
    imageCredit: 'AI 輔助繪製｜衛教示意圖，非實際病例或診斷影像',
    reviewer,
    relatedLinks: defaultRelatedLinks,
    // intro: '其他疾病可能使甲狀腺數值暫時偏低，形成非甲狀腺性病態症候群。只看一次 TT4 數值，可能無法正確判斷是否需要長期補充甲狀腺素。',
    highlights: [
      'TT4 偏低未必等於原發性甲狀腺低下症。',
      '甲狀腺素可能加快心跳，心臟病犬用藥前需審慎評估。',
      '診斷需整合臨床症狀、TT4、fT4、cTSH 與其他疾病狀態。'
    ],
    sections: [
      {
        title: '噗噗的甲狀腺數值與心臟負擔',
        paragraphs: [
          '噗噗原本在他院因脫毛等皮膚問題，且總甲狀腺素(Total T4, TT4)過低而補充甲狀腺素,由於甲狀腺素容易造成心跳過快增加心臟負擔，而噗噗在補充甲狀腺素前除了脫毛與TT4過低外，並沒有其他符合原發性甲狀腺低下症的症狀，也同時存在腱索斷裂與心臟擴大。由於缺乏其他典型原發性甲狀腺低下症表現，醫療團隊評估後逐步減少並停止甲狀腺素補充。',
          '停藥後在家心跳逐步減慢；待心臟病與胰臟炎穩定後，甲狀腺數值維持正常，毛髮也重新長出。'
        ]
      },
      // {
      //   title: '為什麼其他疾病會影響甲狀腺數值？',
      //   paragraphs: [
      //    // '胰臟炎、慢性病與其他身體壓力可能使甲狀腺檢驗數值下降，但這不一定代表甲狀腺本身失去功能。',
      //     '醫師可能依狀況安排 fT4、cTSH 或後續複驗，並搭配症狀與病程判斷。'
      //   ]
      // },
      {
        title: '不要自行開始或停止甲狀腺素',
        paragraphs: [
          '甲狀腺素會影響心跳，對已有心臟疾病的毛孩尤其需要謹慎。是否使用、調整或停止，都應由獸醫師依完整資料決定。',
          '若毛孩同時有皮膚、內分泌與心臟問題，跨系統評估能減少單一數值造成的誤判。'
        ]
      }
    ],
    sources: [
      { publisher: '專心動物醫院 Facebook', date: '2022-05-13', title: '非甲狀腺性病態症候群案例', url: 'https://www.facebook.com/share/p/1FkiCSYmjE/' },
      { publisher: 'Journal of Veterinary Internal Medicine', date: '2017', title: 'Effects of levothyroxine administration in euthyroid dogs', url: 'https://onlinelibrary.wiley.com/doi/10.1111/jvim.14711' }
    ]
  },
  {
    slug: 'pet-fainting-first-aid',
    category: '常見警訊',
    label: 'Facebook Care Guide',
    date: '2026-06-15',
    sourceDate: '2023-09-01',
    title: '毛孩突然昏倒怎麼辦？昏厥、癲癇與神經問題的初步判斷',
    description: '整理犬貓突然倒下時的觀察重點、就醫警訊，以及心臟、腦部與神經骨骼問題的差異。',
    image: '/imgs/articles-watercolor/pet-fainting-first-aid.webp',
    updatedDate: '2026-09-22',
    imageCaption: '',
    imageCredit: 'AI 輔助繪製｜衛教示意圖，非實際病例或診斷影像',
    reviewer,
    relatedLinks: defaultRelatedLinks,
    intro: '毛孩突然倒下可能與心臟、腦部、神經或骨骼問題有關。事發當下保持安全並留下完整紀錄，有助於醫師判斷。',
    highlights: [
      '先確認環境安全、呼吸與意識，並記錄發作持續時間。',
      '在不延誤救援的前提下拍攝影片，記錄發作前、中、後變化。',
      '呼吸窘迫、黏膜顏色改變、反覆昏倒或持續抽搐應立即就醫。'
    ],
    sections: [
      {
        title: '突然倒下可能有哪些原因？',
        paragraphs: [
          '心臟疾病、心律不整或迷走神經反射可能造成大腦短暫缺血缺氧；癲癇則是大腦不正常放電；脊椎或神經受損也可能讓毛孩突然失去支撐。',
          '不同疾病的表現可能相似，僅靠一次發作的外觀不一定能確診。'
        ]
      },
      {
        title: '發作當下要記錄什麼？',
        paragraphs: [
          '記錄發作前是否運動、受刺激或有異常行為；發作時注意意識、肌肉僵直或癱軟、抽搐、黏膜顏色、呼吸與心跳；發作後觀察是否疲倦、流口水或有神經症狀。',
          '若安全且不影響救援，可拍攝完整影片並計時。這些資訊常能協助醫師選擇心臟科、神經科或影像檢查方向。'
        ]
      },
      {
        title: '哪些狀況需要立即送醫？',
        paragraphs: [
          '若毛孩呼吸困難、舌頭或黏膜顏色異常、失去意識後未迅速恢復、短時間反覆倒下，或抽搐持續超過數分鐘，應立即就醫。',
          '搬運時避免再次受傷，並提前準備運輸工具。若毛孩沒有呼吸與意識，應依受過的犬貓心肺復甦訓練施救並同步送醫。'
        ]
      }
    ],
    sources: [{ publisher: '專心動物醫院 Facebook', date: '2023-09-01', title: '寵物昏倒應對守則', url: 'https://www.facebook.com/share/p/1D5JSJfEy5/' }]
  },
  {
    slug: 'congenital-heart-disease-preoperative-screening',
    category: '心臟檢查',
    label: 'Facebook Care Guide',
    date: '2026-06-15',
    sourceDate: '2023-09-13',
    title: '年輕犬貓也需要術前心臟檢查：認識常見先天性心臟病',
    description: '從邊境牧羊犬 Happy 的案例，理解絕育與麻醉前心臟評估，以及常見先天性心臟病。',
    image: '/imgs/care/congenital-heart-screening.jpg',
    imageCaption: '',
    imageCredit: 'AI 輔助繪製｜衛教示意圖，非實際病例或診斷影像',
    reviewer,
    intro: '許多年輕犬貓外觀看起來健康，先天性心臟病卻可能尚未出現明顯症狀。術前檢查是辨識麻醉風險的重要機會。',
    highlights: [
      '年輕與活潑不能完全排除先天性心臟病。',
      '聽診發現心雜音後，通常需進一步心臟超音波評估。',
      '先穩定或治療心臟問題，再安排非緊急手術，能降低風險。'
    ],
    sections: [
      {
        title: 'Happy 在絕育前發現開放性動脈導管',
        paragraphs: [
          '快滿一歲的邊境牧羊犬 Happy 平時活力充沛，為了絕育手術接受術前檢查時，醫師聽到明顯心雜音。X 光與心臟超音波顯示心臟擴大，並確診開放性動脈導管。',
          '醫療團隊先處理心臟問題。Happy 接受心導管手術關閉動脈導管，心臟狀況穩定後才完成絕育手術。'
        ]
      },
      {
        title: '常見先天性心臟病有哪些？',
        paragraphs: [
          '犬貓常見先天性心臟病包括開放性動脈導管、肺動脈狹窄、主動脈狹窄、心室中隔缺損與心房中隔缺損。不同疾病對心臟的影響、症狀與治療方式皆不同。',
          '部分疾病可在聽診時發現典型心雜音；另一些疾病可能沒有明顯心雜音，需要心臟超音波才能辨識。'
        ]
      },
      {
        title: '術前評估不只是一份血檢',
        paragraphs: [
          '麻醉前通常會依年齡、品種與手術需求安排理學檢查、血液檢查與影像評估。若聽到心雜音、曾有運動不耐或品種風險，應和醫師討論心臟評估。',
          '及早發現先天性心臟病，有助於規劃治療、麻醉與後續追蹤，避免在疾病惡化後才察覺。'
        ]
      }
    ],
    sources: [{ publisher: '專心動物醫院 Facebook', date: '2023-09-13', title: '絕育手術術前心臟檢查的重要性', url: 'https://www.facebook.com/share/p/18sgrmYefe/' }],
    relatedLinks: [
      { title: '犬貓心臟專科服務', path: '/services/veterinary-cardiology' },
      { title: '犬貓心臟超音波', path: '/services/echocardiography' },
      { title: '犬貓心臟病大哉問', path: '/articles/pet-heart-disease-warning-signs' }
    ]
  }
]

export const getCareArticle = (slug) => careArticles.find((article) => article.slug === slug)
