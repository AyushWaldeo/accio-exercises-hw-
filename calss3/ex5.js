// **Task:**

// An online shopping website displays available discount coupons. Some coupons have expired and need to be removed.

// **Requirements:**

const couponList = document.getElementById("couponList");
console.log(couponList);
// 1. Remove "WELCOME10" using element.remove()
const welcomeCoupon = document.getElementById("welcome");
welcomeCoupon.remove();
console.log(welcomeCoupon);

// 2. Remove "SUMMER20" using removeChild()
const summerCoupon = document.getElementById("summer");
couponList.removeChild(summerCoupon);
console.log(summerCoupon);

// 4. Display the remaining number of coupons in the console
const remainingCoupons = document.getElementsByClassName("coupon");
console.log(remainingCoupons.length); // Outputs: 2
