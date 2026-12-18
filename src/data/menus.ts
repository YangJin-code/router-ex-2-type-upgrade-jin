import type { Menu,Tab } from "../type";


export const categories:Tab[] = ["전체","빵", "차·커피", "에이드·스무디", "디저트"];

// category는 위 categories 중 하나예요
export const menus:Menu[] = [    
    { id: 17, name: "식빵", category: "빵", price: 2500, emoji: "🍞", color: "#F5F5F4", desc: "든든한 식빵 이요." },
    { id: 18, name: "바게트", category: "빵", price: 2500, emoji: "🥖", color: "#F5F5F4", desc: "프랑스식 바게트" },
    { id: 19, name: "도넛", category: "디저트", price: 2500, emoji: "🍩", color: "#F5F5F4", desc: "달달한 초코 도넛" },
    { id: 19, name: "생일 케이크", category: "빵", price: 12500, emoji: "🎂", color: "#F5F5F4", desc: "생일을 위한 생크림 케이크" },    
    { id: 8, name: "크루아상", category: "빵", price: 3500, emoji: "🥐", color: "#FFEDD5", desc: "버터 향이 가득하고 겹겹이 바삭한 빵이에요." },
    { id: 1, name: "아메리카노", category: "차·커피", price: 4000, emoji: "☕", color: "#FEF3C7", desc: "진한 에스프레소에 물을 더한 기본 커피예요." },
    { id: 2, name: "카페라테", category: "차·커피", price: 4500, emoji: "🥛", color: "#EDE9FE", desc: "에스프레소에 부드러운 우유를 듬뿍 넣었어요." },
    { id: 3, name: "딸기 스무디", category: "에이드·스무디", price: 5500, emoji: "🍓", color: "#FCE7F3", desc: "딸기를 통째로 갈아 만든 상큼한 스무디예요." },
    { id: 4, name: "녹차 라테", category: "차·커피", price: 5000, emoji: "🍵", color: "#ECFDF5", desc: "쌉싸름한 녹차와 고소한 우유가 잘 어울려요." },
    { id: 5, name: "초코 라테", category: "차·커피", price: 5000, emoji: "🍫", color: "#FDF2E9", desc: "진한 초콜릿에 따뜻한 우유를 더했어요." },
    { id: 6, name: "레몬 에이드", category: "에이드·스무디", price: 5500, emoji: "🍋", color: "#FEF9C3", desc: "레몬과 탄산수로 만든 시원한 음료예요." },
    { id: 7, name: "버블티", category: "차·커피", price: 5000, emoji: "🧋", color: "#F1F5F9", desc: "홍차를 진하게 우려 우유와 섞었어요." },

    { id: 9, name: "파르페", category: "디저트", price: 5000, emoji: "🍨", color: "#FAF5FF", desc: "바닐라,초코, 딸기 맛의 아이스크림 이에요." },
    { id: 10, name: "푸딩", category: "디저트", price: 5500, emoji: "🍮", color: "#FFF7ED", desc: "달콤한 카라멜을 뿌린 커스터드 푸딩이에요." },
    { id: 11, name: "복숭아 아이스티", category: "차·커피", price: 4500, emoji: "🍑", color: "#FFE4E6", desc: "복숭아 향이 나는 시원하고 달콤한 차예요." },
    { id: 12, name: "자몽 에이드", category: "에이드·스무디", price: 5500, emoji: "🍊", color: "#FEE2E2", desc: "쌉쌀한 자몽과 탄산수로 만든 상큼한 음료예요." },
    { id: 13, name: "망고 스무디", category: "에이드·스무디", price: 5500, emoji: "🥭", color: "#FFFBEB", desc: "잘 익은 망고를 갈아 만든 달콤한 스무디예요." },
    { id: 14, name: "청포도 에이드", category: "에이드·스무디", price: 5500, emoji: "🍇", color: "#F7FEE7", desc: "청포도와 탄산수로 만든 톡 쏘는 음료예요." },
    { id: 15, name: "치즈케이크", category: "빵", price: 5500, emoji: "🍰", color: "#FDF4FF", desc: "꾸덕하고 진한 크림치즈로 만든 케이크예요." },
    { id: 16, name: "초코 쿠키", category: "디저트", price: 2500, emoji: "🍪", color: "#F5F5F4", desc: "초코칩이 콕콕 박힌 바삭한 쿠키예요." },

];