export type Category= "빵"| "차·커피"| "에이드·스무디"| "디저트"

export type Tab="전체" | Category

export type Menu={
    id:number,
    name:string,
    category:string,
    price:number,
    emoji:string,
    color:string,
    desc:string
}

export type CartItem= Menu & {count:number}

export type OrderInfo={count:number, total:number}