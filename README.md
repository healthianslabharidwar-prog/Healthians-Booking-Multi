# Healthians Labs Haridwar – Blood Test Booking Website

Mobile-friendly booking website: health packages, search across 1766 tests, home collection / lab visit,
pin code, email, WhatsApp booking message with total amount and UPI payment link.

Ye ek simple static website hai (sirf HTML, CSS, JavaScript). Kisi server ya install ki zaroorat nahi.

## Folder structure

```
healthians-booking/
├── index.html            Main page
├── css/style.css         Design / colours
├── js/config.js          WhatsApp number, UPI ID, discount % (yahan se badlein)
├── js/packages-data.js   Packages, prices aur test lists
├── js/tests-data.js      1766 tests ki price list
├── js/app.js             Website ka logic (search, discount, booking message)
└── assets/logo.png       Healthians Labs logo
```

## GitHub par kaise add karein (bina coding ke)

1. Apni existing repository kholein.
2. **Add file → Upload files** dabayein.
3. Poora `healthians-booking` folder drag and drop karein (ya zip khol kar uske andar ki files).
4. Neeche **Commit changes** dabayein.

Folder repository ke andar ek alag folder mein rahega, isliye aapki purani files par koi asar nahi padega.

## Website live kaise karein (GitHub Pages)

1. Repository mein **Settings → Pages** kholein.
2. Source mein apni branch (`main`) aur folder `/ (root)` chunein, **Save** dabayein.
3. Kuch minute baad website is link par khulegi:
   `https://YOUR-USERNAME.github.io/YOUR-REPO/healthians-booking/`

Agar aapki repository React / Next.js project hai, to `healthians-booking` folder ko `public/` folder ke andar rakhein.
Tab page `/healthians-booking/index.html` par khulega.

## Kya kahan badlein

| Badlav | File |
|---|---|
| WhatsApp number, UPI ID, discount % | `js/config.js` |
| Packages, prices, test list | `js/packages-data.js` |
| Individual tests ki price list | `js/tests-data.js` |
| Call button ka number (header, footer) | `index.html` (9520169009 search karke badlein) |
| Colours / design | `css/style.css` |

## Discount rules

- Packages par 30% off (jin par pehle se offer hai, unpar wahi offer rehta hai).
- Individual tests par 20% off, jinki MRP Rs.500 ya usse upar ho.
- Booking message mein Total MRP, Discount, Total Booking Amount aur UPI link jaata hai.

## Note

Booking customer ke WhatsApp se lab ke number par jaati hai. Website par koi server ya database nahi hai.
