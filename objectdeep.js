let mobile = {

    productId:1,
    name :"Iphone",
    description :"This is iphone 16 pro",
    delivery :"20-7-2026",
    rating : 4,
    ratingType : "star",
    price:"130000",
    priceType:"INR",

    varients:[
        {
            varientId:1,
            varientColor:"orenge",
            varientPriceDiff:"2000",
            varientPrice:"INR",
        },
        {
            varientId:2,
            varientColor:"pink",
            varientPriceDiff:"3000",
            varientPrice:"INR",
        },
        {
            varientId:3,
            varientColor:"blue",
            varientPriceDiff:"4000",
            varientPrice:"INR",
        }
    ],

    configurartion:[
        {
            configurartionId:1,
            rowsize:'12 GB',
            ramsioze:'8 GB',
        },
        {
            configurartionId:2,
            rowsize:'123 GB',
            ramsioze:'3 GB',
        },
        {
            configurartionId:3,
            rowsize:'122 GB',
            ramsioze:'6 GB',
        }
    ],

    "reviewes":[
        {
            reviweId : 1,
            reviewEmail:"sandeep@gmail.com",
            reviewMobile:3426556656,
            reviewDescription:"this is good product 1"
        },
        {
            reviweId : 2,
            reviewEmail:"sandeepkumar@gmail.com",
            reviewMobile:null,
            reviewDescription:"this is good product 2"
        },
        {
            reviweId : 3,
            reviewEmail:null,
            reviewMobile:3435433462,
            reviewDescription:"this is good product 3"
        }
    ]
}

console.log(mobile);

console.log("--------------");

console.table(mobile);
