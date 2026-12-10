import {
  CigaretteOff,
  CookingPot,
  Footprints,
  KeyRound,
  PawPrint,
  PartyPopper,
  Recycle,
  Thermometer,
  Volume2,
  WashingMachine,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Lang } from '../types';
import { isBuiltInLang } from '../types';

export interface RuleText {
  title: string;
  desc: string;
}

export interface RuleDef {
  id: string;
  icon: LucideIcon;
  text: Record<Lang, RuleText>;
}

/**
 * 호스트가 체크박스로 고르는 표준 하우스 룰 10종.
 * 내장 번역 15개국어(한국어·English·日本語·中文·繁體·Español·Français·Deutsch·
 * Italiano·Português·ไทย·Tiếng Việt·Bahasa Indonesia·Русский·العربية)로 완역되어 있다.
 */
export const HOUSE_RULES: RuleDef[] = [
  {
    id: 'no_smoking',
    icon: CigaretteOff,
    text: {
      ko: { title: '금연', desc: '건물 안에서는 흡연할 수 없습니다. 흡연은 출입구 밖에서 부탁드립니다.' },
      en: { title: 'No smoking', desc: 'Smoking is not allowed inside the building. Please smoke outside the entrance.' },
      ja: { title: '禁煙', desc: '館内は禁煙です。喫煙は入口の外でお願いします。' },
      zh: { title: '禁止吸烟', desc: '楼内禁止吸烟，请到入口外吸烟。' },
      'zh-TW': { title: '禁止吸菸', desc: '室內全面禁菸，請至入口外吸菸。' },
      es: { title: 'Prohibido fumar', desc: 'No se puede fumar dentro del edificio. Fume fuera de la entrada.' },
      fr: { title: 'Non-fumeur', desc: "Il est interdit de fumer à l'intérieur. Merci de fumer dehors, devant l'entrée." },
      de: { title: 'Rauchverbot', desc: 'Im Gebäude darf nicht geraucht werden. Bitte rauchen Sie draußen vor dem Eingang.' },
      it: { title: 'Vietato fumare', desc: "Non è consentito fumare all'interno. Si prega di fumare fuori dall'ingresso." },
      pt: { title: 'Proibido fumar', desc: 'Não é permitido fumar dentro do edifício. Fume do lado de fora da entrada.' },
      th: { title: 'ห้ามสูบบุหรี่', desc: 'ห้ามสูบบุหรี่ภายในอาคาร กรุณาสูบบุหรี่นอกทางเข้า' },
      vi: { title: 'Không hút thuốc', desc: 'Không hút thuốc trong nhà. Vui lòng hút thuốc bên ngoài cửa ra vào.' },
      id: { title: 'Dilarang merokok', desc: 'Tidak boleh merokok di dalam gedung. Silakan merokok di luar pintu masuk.' },
      ru: { title: 'Не курить', desc: 'В здании курить нельзя. Пожалуйста, курите на улице у входа.' },
      ar: { title: 'ممنوع التدخين', desc: 'التدخين غير مسموح داخل المبنى. يُرجى التدخين خارج المدخل.' },
    },
  },
  {
    id: 'quiet',
    icon: Volume2,
    text: {
      ko: { title: '정숙 (22:00–08:00)', desc: '밤 10시부터 아침 8시까지는 이웃을 위해 조용히 해 주세요.' },
      en: { title: 'Quiet hours (10 pm–8 am)', desc: 'Please keep noise down between 10 pm and 8 am for our neighbours.' },
      ja: { title: '静粛（22:00〜08:00）', desc: '午後10時から午前8時までは、近隣のためにお静かにお願いします。' },
      zh: { title: '安静时间（22:00–08:00）', desc: '晚上10点至早上8点请保持安静，照顾邻里。' },
      'zh-TW': { title: '安靜時間（22:00–08:00）', desc: '晚上10點至早上8點請保持安靜，顧及鄰居。' },
      es: { title: 'Horas de silencio (22:00–08:00)', desc: 'Mantén el ruido bajo entre las 22:00 y las 08:00 por los vecinos.' },
      fr: { title: 'Heures calmes (22h–8h)', desc: 'Merci de rester silencieux entre 22h et 8h pour les voisins.' },
      de: { title: 'Ruhezeiten (22–8 Uhr)', desc: 'Bitte zwischen 22 und 8 Uhr leise sein – Rücksicht auf die Nachbarn.' },
      it: { title: 'Ore di silenzio (22:00–08:00)', desc: 'Mantieni un tono basso tra le 22:00 e le 08:00 per i vicini.' },
      pt: { title: 'Horário de silêncio (22h–8h)', desc: 'Mantenha o volume baixo entre 22h e 8h por causa dos vizinhos.' },
      th: { title: 'เวลาห้ามส่งเสียง (22:00–08:00)', desc: 'กรุณาเบาเสียงระหว่าง 22:00–08:00 เพื่อความสงบของเพื่อนบ้าน' },
      vi: { title: 'Giờ yên tĩnh (22:00–08:00)', desc: 'Vui lòng giữ yên tĩnh từ 22:00 đến 08:00 để không ảnh hưởng hàng xóm.' },
      id: { title: 'Jam tenang (22.00–08.00)', desc: 'Mohon tenang antara pukul 22.00 dan 08.00 demi tetangga.' },
      ru: { title: 'Тихие часы (22:00–08:00)', desc: 'Пожалуйста, соблюдайте тишину с 22:00 до 08:00 ради соседей.' },
      ar: {
        title: 'ساعات الهدوء (22:00–08:00)',
        desc: 'يُرجى الالتزام بالهدوء بين الساعة 10 مساءً و8 صباحًا مراعاةً للجيران.',
      },
    },
  },
  {
    id: 'shoes',
    icon: Footprints,
    text: {
      ko: { title: '실내화', desc: '현관에서 신발을 벗고 실내화를 신어 주세요.' },
      en: { title: 'Shoes off indoors', desc: 'Please take off your shoes at the door and use the indoor slippers.' },
      ja: { title: '土足禁止', desc: '玄関で靴を脱ぎ、スリッパをご利用ください。' },
      zh: { title: '室内请脱鞋', desc: '请在门口脱鞋，换上室内拖鞋。' },
      'zh-TW': { title: '室內請脫鞋', desc: '請在門口脫鞋，換上室內拖鞋。' },
      es: { title: 'Sin zapatos', desc: 'Quítate los zapatos en la entrada y usa las zapatillas de casa.' },
      fr: { title: "Chaussures à l'entrée", desc: "Merci d'enlever vos chaussures à l'entrée et de mettre les chaussons fournis." },
      de: { title: 'Schuhe aus', desc: 'Bitte die Schuhe an der Tür ausziehen und die Hausschuhe benutzen.' },
      it: { title: 'Scarpe fuori', desc: 'Togliti le scarpe all\u2019ingresso e usa le ciabatte fornite.' },
      pt: { title: 'Sapatos na entrada', desc: 'Tire os sapatos na porta e use os chinelos da casa.' },
      th: { title: 'ถอดรองเท้า', desc: 'กรุณาถอดรองเท้าที่หน้าประตูและใส่รองเท้าแตะในห้อง' },
      vi: { title: 'Bỏ giày dép', desc: 'Vui lòng bỏ giày dép ở cửa và đi dép trong nhà.' },
      id: { title: 'Lepas alas kaki', desc: 'Mohon lepas sepatu di pintu dan pakai sandal yang disediakan.' },
      ru: { title: 'Без обуви', desc: 'Пожалуйста, снимайте обувь у входа и пользуйтесь тапочками.' },
      ar: { title: 'خلع الأحذية', desc: 'يُرجى خلع الحذاء عند الباب وارتداء النعال الداخلي.' },
    },
  },
  {
    id: 'trash',
    icon: Recycle,
    text: {
      ko: { title: '분리수거', desc: '일반 쓰레기·재활용·음식물 쓰레기를 구분해 버려 주세요.' },
      en: { title: 'Recycling', desc: 'Please separate general waste, recycling and food waste.' },
      ja: { title: 'ゴミの分別', desc: '一般ゴミ・資源ゴミ・生ゴミを分けて捨ててください。' },
      zh: { title: '垃圾分类', desc: '请将普通垃圾、可回收物和厨余垃圾分类投放。' },
      'zh-TW': { title: '垃圾分類', desc: '請將一般垃圾、回收物與廚餘分類丟棄。' },
      es: { title: 'Reciclaje', desc: 'Separa la basura general, los envases reciclables y los restos de comida.' },
      fr: { title: 'Tri des déchets', desc: 'Merci de séparer déchets ménagers, recyclage et déchets alimentaires.' },
      de: { title: 'Mülltrennung', desc: 'Bitte Restmüll, Recycling und Bioabfall getrennt entsorgen.' },
      it: { title: 'Raccolta differenziata', desc: 'Separa i rifiuti indifferenziati, la raccolta e l\u2019umido.' },
      pt: { title: 'Reciclagem', desc: 'Separe o lixo comum, os recicláveis e os restos de comida.' },
      th: { title: 'แยกขยะ', desc: 'กรุณาแยกขยะทั่วไป ขยะรีไซเคิล และขยะอาหาร' },
      vi: { title: 'Phân loại rác', desc: 'Vui lòng phân loại rác sinh hoạt, rác tái chế và rác thực phẩm.' },
      id: { title: 'Memilah sampah', desc: 'Mohon pilahkan sampah umum, sampah daur ulang, dan sampah makanan.' },
      ru: { title: 'Сортировка мусора', desc: 'Пожалуйста, разделяйте обычный мусор, вторсырьё и пищевые отходы.' },
      ar: {
        title: 'فرز النفايات',
        desc: 'يُرجى فصل النفايات العامة والنفايات القابلة لإعادة التدوير ونفايات الطعام.',
      },
    },
  },
  {
    id: 'no_party',
    icon: PartyPopper,
    text: {
      ko: { title: '파티·추가 방문객 금지', desc: '예약한 인원 외에는 숙박할 수 없으며, 파티·모임은 삼가 주세요.' },
      en: { title: 'No parties or extra guests', desc: 'Only registered guests may stay. Please no parties or gatherings.' },
      ja: {
        title: 'パーティー・宿泊者以外の立入禁止',
        desc: '予約者以外の宿泊やパーティー・集まりはご遠慮ください。',
      },
      zh: { title: '禁止聚会和留宿他人', desc: '仅限预订客人入住，请勿举办聚会或带他人留宿。' },
      'zh-TW': { title: '禁止聚會與留宿他人', desc: '僅限預訂客人入住，請勿舉辦聚會或帶他人留宿。' },
      es: {
        title: 'Sin fiestas ni invitados',
        desc: 'Solo pueden alojarse los huéspedes registrados. No se permiten fiestas ni reuniones.',
      },
      fr: {
        title: "Pas de fêtes ni d'invités",
        desc: 'Seuls les voyageurs enregistrés peuvent séjourner. Merci d\u2019éviter fêtes et rassemblements.',
      },
      de: {
        title: 'Keine Partys oder weitere Gäste',
        desc: 'Nur angemeldete Gäste dürfen übernachten. Bitte keine Partys oder Treffen.',
      },
      it: {
        title: 'Niente feste o ospiti extra',
        desc: 'Possono soggiornare solo gli ospiti registrati. Niente feste o raduni.',
      },
      pt: {
        title: 'Sem festas nem visitas',
        desc: 'Apenas os hóspedes registrados podem se hospedar. Não faça festas ou reuniões.',
      },
      th: {
        title: 'ห้ามจัดปาร์ตี้หรือพาผู้อื่นเข้าพัก',
        desc: 'ผู้เข้าพักได้เฉพาะผู้ที่จองไว้เท่านั้น กรุณางดปาร์ตี้และการรวมตัว',
      },
      vi: {
        title: 'Không tiệc tùng, không thêm khách',
        desc: 'Chỉ khách đã đặt phòng được lưu trú. Vui lòng không tổ chức tiệc hay tụ tập.',
      },
      id: {
        title: 'Dilarang pesta atau tamu tambahan',
        desc: 'Hanya tamu terdaftar yang boleh menginap. Mohon tidak berpesta atau berkumpul.',
      },
      ru: {
        title: 'Без вечеринок и лишних гостей',
        desc: 'Проживать могут только зарегистрированные гости. Пожалуйста, без вечеринок и сборищ.',
      },
      ar: {
        title: 'ممنوع الحفلات أو ضيوف إضافيون',
        desc: 'لا يُسمح بالإقامة إلا للضيوف المسجلين. يُرجى الامتناع عن الحفلات والتجمعات.',
      },
    },
  },
  {
    id: 'kitchen',
    icon: CookingPot,
    text: {
      ko: { title: '주방 사용 후 정리', desc: '조리 후 설거지와 정리를 해 주세요. 냄새가 강한 요리는 삼가 주세요.' },
      en: { title: 'Kitchen clean-up', desc: 'Please wash up and tidy the kitchen after cooking. Avoid strong-smelling food.' },
      ja: {
        title: 'キッチン使用後の片付け',
        desc: '調理後は洗い物と片付けをお願いします。匂いの強い料理はご遠慮ください。',
      },
      zh: { title: '使用厨房后请清理', desc: '烹饪后请清洗餐具并整理，避免制作气味浓烈的食物。' },
      'zh-TW': { title: '使用廚房後請清理', desc: '烹飪後請清洗餐具並整理，避免製作氣味濃烈的食物。' },
      es: {
        title: 'Limpieza de la cocina',
        desc: 'Lava los platos y recoge después de cocinar. Evita cocinar alimentos con olores fuertes.',
      },
      fr: {
        title: 'Cuisine à nettoyer',
        desc: 'Merci de faire la vaisselle et de ranger après avoir cuisiné. Évitez les plats très odorants.',
      },
      de: {
        title: 'Küche aufräumen',
        desc: 'Bitte nach dem Kochen abwaschen und aufräumen. Vermeide stark riechende Speisen.',
      },
      it: {
        title: 'Cucina da riordinare',
        desc: 'Lava i piatti e riordina dopo aver cucinato. Evita cibi dall\u2019odore forte.',
      },
      pt: { title: 'Cozinha limpa', desc: 'Lave a louça e organize depois de cozinhar. Evite alimentos com odor forte.' },
      th: {
        title: 'ทำความสะอาดครัวหลังใช้งาน',
        desc: 'กรุณาล้างจานและเก็บของหลังทำอาหาร งดทำอาหารที่มีกลิ่นแรง',
      },
      vi: { title: 'Dọn dẹp bếp', desc: 'Vui lòng rửa bát và dọn dẹp sau khi nấu. Tránh nấu món có mùi mạnh.' },
      id: { title: 'Bersihkan dapur', desc: 'Mohon cuci piring dan rapikan setelah memasak. Hindari masakan berbau menyengat.' },
      ru: {
        title: 'Уборка на кухне',
        desc: 'Пожалуйста, мойте посуду и убирайте после готовки. Не готовьте блюда с сильным запахом.',
      },
      ar: {
        title: 'تنظيف المطبخ',
        desc: 'يُرجى غسل الأواني وترتيب المطبخ بعد الطبخ. تجنّب الأطعمة ذات الرائحة القوية.',
      },
    },
  },
  {
    id: 'laundry',
    icon: WashingMachine,
    text: {
      ko: { title: '세탁기 사용 시간 (08:00–22:00)', desc: '세탁기와 건조기는 낮 시간대에만 사용해 주세요.' },
      en: { title: 'Laundry hours (8 am–10 pm)', desc: 'Please use the washer and dryer during the day only.' },
      ja: {
        title: '洗濯機の使用時間（08:00〜22:00）',
        desc: '洗濯機・乾燥機は日中の時間帯にご利用ください。',
      },
      zh: { title: '洗衣机使用时间（08:00–22:00）', desc: '请在白天使用洗衣机和烘干机。' },
      'zh-TW': { title: '洗衣機使用時間（08:00–22:00）', desc: '請在白天使用洗衣機和烘乾機。' },
      es: { title: 'Horario de lavado (08:00–22:00)', desc: 'Usa la lavadora y la secadora solo durante el día.' },
      fr: {
        title: 'Heures de lessive (8h–22h)',
        desc: "Merci d'utiliser le lave-linge et le sèche-linge en journée uniquement.",
      },
      de: { title: 'Waschzeiten (8–22 Uhr)', desc: 'Waschmaschine und Trockner bitte nur tagsüber nutzen.' },
      it: { title: 'Orario lavatrice (08:00–22:00)', desc: 'Usa lavatrice e asciugatrice solo di giorno.' },
      pt: {
        title: 'Horário da lavanderia (08:00–22:00)',
        desc: 'Use a máquina de lavar e a secadora apenas durante o dia.',
      },
      th: {
        title: 'เวลาใช้เครื่องซักผ้า (08:00–22:00)',
        desc: 'กรุณาใช้เครื่องซักผ้าและเครื่องอบผ้าเฉพาะตอนกลางวัน',
      },
      vi: { title: 'Giờ giặt (08:00–22:00)', desc: 'Vui lòng dùng máy giặt và máy sấy vào ban ngày.' },
      id: { title: 'Jam mencuci (08.00–22.00)', desc: 'Mohon gunakan mesin cuci dan pengering hanya pada siang hari.' },
      ru: {
        title: 'Часы стирки (08:00–22:00)',
        desc: 'Пользуйтесь стиральной и сушильной машиной только днём.',
      },
      ar: { title: 'أوقات الغسيل (08:00–22:00)', desc: 'يُرجى استخدام الغسالة والمجفف نهارًا فقط.' },
    },
  },
  {
    id: 'boiler',
    icon: Thermometer,
    text: {
      ko: { title: '보일러·에어컨', desc: '외출 시에는 보일러와 에어컨을 꺼 주세요. 실내 온도는 적정하게 유지해 주세요.' },
      en: { title: 'Heating & air conditioning', desc: 'Please switch off the heating and AC when you go out.' },
      ja: {
        title: '暖房・冷房',
        desc: '外出時は暖房・冷房を切ってください。室温は適温でお願いします。',
      },
      zh: { title: '暖气与空调', desc: '外出时请关闭暖气与空调，保持适宜室温。' },
      'zh-TW': { title: '暖氣與空調', desc: '外出時請關閉暖氣與空調，保持適宜室溫。' },
      es: {
        title: 'Calefacción y aire',
        desc: 'Apaga la calefacción y el aire al salir. Mantén una temperatura razonable.',
      },
      fr: {
        title: 'Chauffage et climatisation',
        desc: "Merci d'éteindre le chauffage et la clim en sortant, et de garder une température raisonnable.",
      },
      de: {
        title: 'Heizung & Klima',
        desc: 'Bitte beim Verlassen Heizung und Klimaanlage ausschalten und eine angemessene Temperatur halten.',
      },
      it: {
        title: 'Riscaldamento e aria condizionata',
        desc: 'Spegni riscaldamento e condizionatore quando esci. Mantieni una temperatura ragionevole.',
      },
      pt: {
        title: 'Aquecimento e ar-condicionado',
        desc: 'Desligue o aquecimento e o ar-condicionado ao sair. Mantenha uma temperatura adequada.',
      },
      th: {
        title: 'เครื่องทำความร้อนและแอร์',
        desc: 'กรุณาปิดเครื่องทำความร้อนและแอร์เมื่อออกไปข้างนอก และรักษาอุณหภูมิให้เหมาะสม',
      },
      vi: {
        title: 'Sưởi và điều hòa',
        desc: 'Vui lòng tắt sưởi và điều hòa khi ra ngoài. Giữ nhiệt độ vừa phải.',
      },
      id: { title: 'Pemanas dan AC', desc: 'Matikan pemanas dan AC saat keluar. Jaga suhu ruangan tetap wajar.' },
      ru: {
        title: 'Отопление и кондиционер',
        desc: 'Пожалуйста, выключайте отопление и кондиционер, уходя. Держите разумную температуру.',
      },
      ar: {
        title: 'التدفئة والتكييف',
        desc: 'يُرجى إطفاء التدفئة والتكييف عند الخروج والحفاظ على درجة حرارة معتدلة.',
      },
    },
  },
  {
    id: 'pets',
    icon: PawPrint,
    text: {
      ko: { title: '반려동물 동반 불가', desc: '알레르기와 안전을 위해 반려동물은 함께 숙박할 수 없습니다.' },
      en: { title: 'No pets', desc: 'For allergy and safety reasons, pets cannot stay with you.' },
      ja: { title: 'ペット不可', desc: 'アレルギー・安全のため、ペットの同伴はご遠慮ください。' },
      zh: { title: '禁止携带宠物', desc: '出于过敏与安全考虑，请勿携带宠物入住。' },
      'zh-TW': { title: '禁止攜帶寵物', desc: '基於過敏與安全考量，請勿攜帶寵物入住。' },
      es: { title: 'No se admiten mascotas', desc: 'Por alergias y seguridad, no se pueden alojar mascotas.' },
      fr: {
        title: 'Animaux non admis',
        desc: "Pour des raisons d'allergie et de sécurité, les animaux ne sont pas acceptés.",
      },
      de: {
        title: 'Keine Haustiere',
        desc: 'Aus Allergie- und Sicherheitsgründen sind Haustiere nicht erlaubt.',
      },
      it: { title: 'Animali non ammessi', desc: 'Per motivi di allergia e sicurezza gli animali non sono ammessi.' },
      pt: {
        title: 'Não aceitamos animais',
        desc: 'Por motivos de alergia e segurança, não são permitidos animais.',
      },
      th: {
        title: 'ไม่อนุญาตสัตว์เลี้ยง',
        desc: 'เนื่องจากโรคภูมิแพ้และความปลอดภัย ไม่อนุญาตให้นำสัตว์เลี้ยงเข้าพัก',
      },
      vi: {
        title: 'Không nhận thú nuôi',
        desc: 'Vì lý do dị ứng và an toàn, không được mang thú nuôi vào ở.',
      },
      id: {
        title: 'Dilarang membawa hewan',
        desc: 'Karena alasan alergi dan keamanan, hewan peliharaan tidak diperbolehkan.',
      },
      ru: {
        title: 'Без животных',
        desc: 'По причинам аллергии и безопасности проживание с животными не разрешено.',
      },
      ar: {
        title: 'لا يُسمح بالحيوانات الأليفة',
        desc: 'لأسباب تتعلق بالحساسية والسلامة، لا يُسمح بإقامة الحيوانات.',
      },
    },
  },
  {
    id: 'key',
    icon: KeyRound,
    text: {
      ko: { title: '체크아웃 시 키 반납', desc: '나가실 때 문을 잠그고 키를 지정된 곳에 두고 가 주세요.' },
      en: { title: 'Return the key at check-out', desc: 'Please lock the door and leave the key where instructed.' },
      ja: {
        title: 'チェックアウト時に鍵を返却',
        desc: 'お出かけの際は施錠し、鍵は指定の場所にお戻しください。',
      },
      zh: { title: '退房时归还钥匙', desc: '离开时请锁好门，并将钥匙放回指定位置。' },
      'zh-TW': { title: '退房時歸還鑰匙', desc: '離開時請鎖好門，並將鑰匙放回指定位置。' },
      es: {
        title: 'Devuelve la llave al salir',
        desc: 'Cierra la puerta con llave y deja la llave donde se te indique.',
      },
      fr: {
        title: 'Rendre la clé au départ',
        desc: 'Merci de fermer à clé et de déposer la clé à l\u2019endroit indiqué.',
      },
      de: {
        title: 'Schlüssel bei Abreise abgeben',
        desc: 'Bitte die Tür abschließen und den Schlüssel am angegebenen Ort lassen.',
      },
      it: { title: 'Riconsegna la chiave', desc: 'Chiudi a chiave e lascia la chiave dove indicato.' },
      pt: { title: 'Devolva a chave', desc: 'Tranque a porta e deixe a chave no local indicado.' },
      th: { title: 'คืนกุญแจเมื่อเช็คเอาท์', desc: 'กรุณาล็อกประตูและวางกุญแจไว้ในจุดที่กำหนด' },
      vi: {
        title: 'Trả chìa khóa khi trả phòng',
        desc: 'Vui lòng khóa cửa và để chìa khóa ở nơi được hướng dẫn.',
      },
      id: {
        title: 'Kembalikan kunci saat check-out',
        desc: 'Mohon kunci pintu dan letakkan kunci di tempat yang ditentukan.',
      },
      ru: {
        title: 'Верните ключ при выезде',
        desc: 'Пожалуйста, заприте дверь и оставьте ключ в указанном месте.',
      },
      ar: {
        title: 'أعِد المفتاح عند المغادرة',
        desc: 'يُرجى إغلاق الباب بالمفتاح وترك المفتاح في المكان المحدد.',
      },
    },
  },
];

export const ruleById = (id: string): RuleDef | undefined => HOUSE_RULES.find((r) => r.id === id);

/** 내장 번역이 없으면 영어 문구로 표시(AI 번역이 오면 덮어쓴다) */
export const ruleText = (id: string, lang: string): RuleText | undefined => {
  const rule = ruleById(id);
  if (!rule) return undefined;
  if (isBuiltInLang(lang)) return rule.text[lang];
  return rule.text.en;
};

/** AI 번역 API에 넘길 영어 원문 */
export const ruleSource = (): { id: string; title: string; desc: string }[] =>
  HOUSE_RULES.map((r) => ({ id: r.id, title: r.text.en.title, desc: r.text.en.desc }));
