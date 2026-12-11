// Sample data for the static demo. Names, prices and people are examples only.
window.D = (() => {
  const cats = [
    { id: 'dal', en: 'Dal & Pulses', mr: 'डाळी', h: 38 },
    { id: 'atta', en: 'Atta & Flour', mr: 'पीठ', h: 30 },
    { id: 'rice', en: 'Rice & Poha', mr: 'तांदूळ', h: 60 },
    { id: 'oil', en: 'Oil & Ghee', mr: 'तेल-तूप', h: 48 },
    { id: 'masala', en: 'Masala', mr: 'मसाले', h: 8 },
    { id: 'sugar', en: 'Sugar, Salt, Gul', mr: 'साखर-मीठ', h: 200 },
    { id: 'dairy', en: 'Dairy & Bread', mr: 'दूध-पाव', h: 210 },
    { id: 'tea', en: 'Tea & Coffee', mr: 'चहा', h: 20 },
    { id: 'snack', en: 'Biscuits & Namkeen', mr: 'फरसाण', h: 28 },
    { id: 'dry', en: 'Dry Fruits', mr: 'सुका मेवा', h: 25 },
    { id: 'veg', en: 'Vegetables', mr: 'भाजी', h: 120 },
    { id: 'clean', en: 'Home Cleaning', mr: 'स्वच्छता', h: 190 },
    { id: 'care', en: 'Personal Care', mr: 'साबण-तेल', h: 280 },
    { id: 'pooja', en: 'Pooja', mr: 'पूजा', h: 330 }
  ];
  const s = (l, p, m, st = true) => ({ l, p, m: m || p, st });
  // in: true = already in the shop; false = only in the master catalog (for Add product / starter shelf)
  const P = [
    ['tur', 'Tur Dal', 'Tur Dal', '', 'dal', 1, 'तुअर दाल', 'तूर डाळ', 'toor tur arhar', 38, 'तूर', [s('500 g', 78, 90), s('1 kg', 150, 175), s('2 kg', 295, 345)], 1],
    ['turp', 'Tur Dal', 'Tur Dal Premium Unpolished', '', 'dal', 1, 'तुअर दाल', 'तूर डाळ', 'toor tur unpolished', 40, 'तूर', [s('500 g', 90, 99), s('1 kg', 178, 195)], 1],
    ['turt', 'Tur Dal', 'Tata Sampann Toor Dal', 'Tata Sampann', 'dal', 0, 'तुअर दाल', 'तूर डाळ', 'toor tur tata', 36, 'तूर', [s('500 g', 99, 105), s('1 kg', 189, 199)], 1],
    ['moong', 'Moong Dal', 'Moong Dal', '', 'dal', 1, 'मूंग दाल', 'मूग डाळ', 'moong mung mug', 55, 'मूग', [s('500 g', 70, 80), s('1 kg', 138, 155)], 1],
    ['chana', 'Chana Dal', 'Chana Dal', '', 'dal', 1, 'चना दाल', 'हरभरा डाळ', 'chana harbhara', 42, 'चणा', [s('500 g', 48, 55), s('1 kg', 94, 105)], 1],
    ['masoor', 'Masoor Dal', 'Masoor Dal', '', 'dal', 1, 'मसूर दाल', 'मसूर डाळ', 'masoor masur', 15, 'मसूर', [s('500 g', 52), s('1 kg', 100)], 0],
    ['matki', 'Matki', 'Matki', '', 'dal', 1, 'मोठ', 'मटकी', 'matki moth usal', 30, 'मटकी', [s('500 g', 60), s('1 kg', 115)], 0],
    ['aash', 'Atta', 'Aashirvaad Shudh Chakki Atta', 'Aashirvaad', 'atta', 0, 'गेहूं का आटा', 'गव्हाचे पीठ', 'atta kanik wheat', 30, 'आटा', [s('1 kg', 62, 66), s('5 kg', 245, 270), s('10 kg', 480, 520)], 1],
    ['atta', 'Atta', 'Chakki Atta (loose)', '', 'atta', 1, 'गेहूं का आटा', 'गव्हाचे पीठ', 'atta kanik', 32, 'पीठ', [s('1 kg', 44), s('5 kg', 210), s('10 kg', 410)], 1],
    ['besan', 'Besan', 'Besan', '', 'atta', 1, 'बेसन', 'बेसन', 'besan gram flour', 50, 'बेसन', [s('500 g', 48, 55), s('1 kg', 92, 105)], 1],
    ['rava', 'Rava', 'Rava (Sooji)', '', 'atta', 1, 'सूजी', 'रवा', 'rava sooji semolina', 45, 'रवा', [s('500 g', 26), s('1 kg', 50)], 1],
    ['jowar', 'Jowar', 'Jowar Atta', '', 'atta', 1, 'ज्वार का आटा', 'ज्वारीचे पीठ', 'jowar jwari bhakri', 35, 'ज्वारी', [s('1 kg', 52), s('2 kg', 100)], 0],
    ['indr', 'Rice', 'Indrayani Rice', '', 'rice', 1, 'इंद्रायणी चावल', 'इंद्रायणी तांदूळ', 'indrayani rice tandul', 60, 'इंद्रायणी', [s('1 kg', 72), s('5 kg', 350), s('10 kg', 690)], 1],
    ['kolam', 'Rice', 'Kolam Rice', '', 'rice', 1, 'कोलम चावल', 'कोलम तांदूळ', 'kolam rice', 58, 'कोलम', [s('1 kg', 58), s('5 kg', 280), s('25 kg', 1350)], 1],
    ['basm', 'Rice', 'India Gate Basmati Rice', 'India Gate', 'rice', 0, 'बासमती चावल', 'बासमती तांदूळ', 'basmati rice', 62, 'बासमती', [s('1 kg', 145, 160), s('5 kg', 690, 750)], 1],
    ['poha', 'Poha', 'Poha Thick', '', 'rice', 1, 'मोटा पोहा', 'जाड पोहे', 'poha pohe', 52, 'पोहे', [s('500 g', 32), s('1 kg', 62)], 1],
    ['sabu', 'Sabudana', 'Sabudana', '', 'rice', 1, 'साबूदाना', 'साबुदाणा', 'sabudana sago upvas', 48, 'साबुदाणा', [s('250 g', 22), s('500 g', 42), s('1 kg', 82)], 1],
    ['sunf', 'Sunflower Oil', 'Fortune Sunlite Sunflower Oil', 'Fortune', 'oil', 0, 'सूरजमुखी तेल', 'सूर्यफूल तेल', 'oil tel sunflower fortune', 48, 'तेल', [s('1 L pouch', 155, 170), s('5 L jar', 760, 820)], 1],
    ['soya', 'Soyabean Oil', 'Gemini Soyabean Oil', 'Gemini', 'oil', 0, 'सोयाबीन तेल', 'सोयाबीन तेल', 'oil tel soyabean gemini', 52, 'तेल', [s('1 L pouch', 135, 148), s('15 L tin', 1950, 2100)], 1],
    ['ghee', 'Ghee', 'Amul Pure Ghee', 'Amul', 'oil', 0, 'घी', 'तूप', 'ghee tup amul', 44, 'तूप', [s('200 ml', 135, 140), s('500 ml', 310, 330), s('1 L', 610, 650)], 1],
    ['haldi', 'Turmeric', 'Haldi Powder', '', 'masala', 1, 'हल्दी', 'हळद', 'haldi halad turmeric', 48, 'हळद', [s('100 g', 24), s('250 g', 58)], 1],
    ['mirchi', 'Chilli Powder', 'Lal Tikhat (Chilli Powder)', '', 'masala', 1, 'लाल मिर्च', 'लाल तिखट', 'mirchi tikhat chilli', 4, 'तिखट', [s('100 g', 30), s('250 g', 72), s('500 g', 140)], 1],
    ['goda', 'Goda Masala', 'Goda Masala', '', 'masala', 0, 'गोडा मसाला', 'गोडा मसाला', 'goda masala amti', 20, 'गोडा', [s('100 g', 55), s('200 g', 105)], 1],
    ['kanda', 'Kanda Lasun Masala', 'Kanda Lasun Masala', '', 'masala', 0, 'प्याज लहसुन मसाला', 'कांदा लसूण मसाला', 'kanda lasun masala kolhapuri', 10, 'कां-ल', [s('100 g', 60), s('200 g', 115)], 1],
    ['garam', 'Garam Masala', 'Everest Garam Masala', 'Everest', 'masala', 0, 'गरम मसाला', 'गरम मसाला', 'garam masala everest', 12, 'गरम', [s('50 g', 45, 48), s('100 g', 85, 90)], 0],
    ['jeera', 'Jeera', 'Jeera', '', 'masala', 1, 'जीरा', 'जिरे', 'jeera jire cumin', 34, 'जिरे', [s('50 g', 28), s('100 g', 54)], 1],
    ['sugar', 'Sugar', 'Sugar', '', 'sugar', 1, 'चीनी', 'साखर', 'sakhar cheeni sugar', 200, 'साखर', [s('500 g', 24), s('1 kg', 48, 50), s('5 kg', 235)], 1],
    ['salt', 'Salt', 'Tata Salt', 'Tata', 'sugar', 0, 'नमक', 'मीठ', 'salt meeth namak tata', 210, 'मीठ', [s('1 kg', 28)], 1],
    ['gul', 'Jaggery', 'Kolhapuri Gul', '', 'sugar', 1, 'गुड़', 'गूळ', 'gul gud jaggery', 32, 'गूळ', [s('500 g', 35), s('1 kg', 68)], 1],
    ['milk', 'Milk', 'Katraj Toned Milk', 'Katraj', 'dairy', 0, 'दूध', 'दूध', 'milk doodh katraj', 210, 'दूध', [s('500 ml', 28), s('1 L', 54)], 1],
    ['amulm', 'Milk', 'Amul Taaza Milk', 'Amul', 'dairy', 0, 'दूध', 'दूध', 'milk doodh amul', 205, 'दूध', [s('500 ml', 30), s('1 L', 58)], 1],
    ['curd', 'Curd', 'Chitale Dahi', 'Chitale', 'dairy', 0, 'दही', 'दही', 'dahi curd chitale', 190, 'दही', [s('200 g', 25), s('400 g', 48)], 1],
    ['paneer', 'Paneer', 'Paneer', '', 'dairy', 0, 'पनीर', 'पनीर', 'paneer', 50, 'पनीर', [s('200 g', 90), s('500 g', 215)], 1],
    ['butter', 'Butter', 'Amul Butter', 'Amul', 'dairy', 0, 'मक्खन', 'बटर', 'butter loni amul', 50, 'बटर', [s('100 g', 58), s('500 g', 285)], 1],
    ['pav', 'Pav', 'Laadi Pav', '', 'dairy', 0, 'पाव', 'पाव', 'pav ladi bun', 35, 'पाव', [s('6 pcs', 30), s('12 pcs', 55)], 1],
    ['eggs', 'Eggs', 'Eggs', '', 'dairy', 0, 'अंडे', 'अंडी', 'anda andi eggs', 40, 'अंडी', [s('6 pcs', 45), s('12 pcs', 88), s('30 tray', 210)], 1],
    ['tata', 'Tea', 'Tata Tea Premium', 'Tata Tea', 'tea', 0, 'चाय', 'चहा', 'tea chai chaha tata', 20, 'चहा', [s('250 g', 140, 150), s('500 g', 275, 290), s('1 kg', 540, 570)], 1],
    ['society', 'Tea', 'Society Tea', 'Society', 'tea', 0, 'चाय', 'चहा', 'tea chai society', 15, 'चहा', [s('250 g', 145), s('500 g', 285)], 0],
    ['bru', 'Coffee', 'Bru Instant Coffee', 'Bru', 'tea', 0, 'कॉफी', 'कॉफी', 'coffee bru', 25, 'कॉफी', [s('50 g', 120), s('100 g', 235)], 1],
    ['parleg', 'Glucose Biscuit', 'Parle-G', 'Parle', 'snack', 0, 'बिस्कुट', 'बिस्किट', 'parle g biscuit', 45, 'पार्ले', [s('₹5 pack', 5), s('₹10 pack', 10), s('Family pack', 90, 100)], 1],
    ['goodday', 'Cookies', 'Britannia Good Day Cashew', 'Britannia', 'snack', 0, 'बिस्कुट', 'बिस्किट', 'good day cookies britannia', 40, 'गुड डे', [s('₹10 pack', 10), s('₹30 pack', 30)], 1],
    ['chivda', 'Chivda', 'Lakshmi Narayan Chivda', 'Lakshmi Narayan', 'snack', 0, 'चिवड़ा', 'चिवडा', 'chivda laxmi narayan', 30, 'चिवडा', [s('250 g', 80), s('500 g', 155)], 1],
    ['bakar', 'Bakarwadi', 'Chitale Bakarwadi', 'Chitale', 'snack', 0, 'भाकरवड़ी', 'बाकरवडी', 'bakarwadi chitale', 25, 'बाकरवडी', [s('250 g', 95), s('500 g', 185)], 1],
    ['wafers', 'Chips', 'Balaji Wafers Masala', 'Balaji', 'snack', 0, 'चिप्स', 'वेफर्स', 'wafers chips balaji', 8, 'वेफर्स', [s('₹10 pack', 10), s('₹20 pack', 20)], 1],
    ['maggi', 'Noodles', 'Maggi Masala Noodles', 'Maggi', 'snack', 0, 'नूडल्स', 'नूडल्स', 'maggi noodles', 50, 'मॅगी', [s('Single', 14), s('4-pack', 56), s('8-pack', 110)], 1],
    ['shengdana', 'Peanuts', 'Shengdana', '', 'dry', 1, 'मूंगफली', 'शेंगदाणे', 'shengdana peanuts moongphali', 30, 'शेंगदाणे', [s('250 g', 40), s('500 g', 78), s('1 kg', 150)], 1],
    ['kaju', 'Cashew', 'Kaju', '', 'dry', 1, 'काजू', 'काजू', 'kaju cashew', 35, 'काजू', [s('100 g', 110), s('250 g', 270)], 1],
    ['khobra', 'Coconut', 'Dry Coconut (Khobra)', '', 'dry', 1, 'सूखा नारियल', 'सुके खोबरे', 'khobra copra coconut', 30, 'खोबरे', [s('1 pc', 35), s('250 g', 75)], 0],
    ['onion', 'Onion', 'Onion', '', 'veg', 1, 'प्याज', 'कांदा', 'kanda pyaz onion', 330, 'कांदा', [s('1 kg', 35), s('2 kg', 70), s('5 kg', 170)], 1],
    ['potato', 'Potato', 'Potato', '', 'veg', 1, 'आलू', 'बटाटा', 'batata aloo potato', 40, 'बटाटा', [s('1 kg', 30), s('2 kg', 58)], 1],
    ['garlic', 'Garlic', 'Garlic', '', 'veg', 1, 'लहसुन', 'लसूण', 'lasun lahsun garlic', 45, 'लसूण', [s('100 g', 22), s('250 g', 52)], 1],
    ['surf', 'Detergent', 'Surf Excel Easy Wash', 'Surf Excel', 'clean', 0, 'डिटर्जेंट', 'धुण्याची पावडर', 'surf detergent washing powder', 200, 'सर्फ', [s('500 g', 70), s('1 kg', 138, 145)], 1],
    ['vim', 'Dishwash', 'Vim Bar', 'Vim', 'clean', 0, 'बर्तन साबुन', 'भांड्याचा साबण', 'vim dishwash bhandi', 100, 'विम', [s('₹10 bar', 10), s('₹20 bar', 20)], 1],
    ['harpic', 'Toilet Cleaner', 'Harpic', 'Harpic', 'clean', 0, 'टॉयलेट क्लीनर', 'टॉयलेट क्लीनर', 'harpic toilet', 215, 'हार्पिक', [s('500 ml', 105), s('1 L', 199)], 0],
    ['goodk', 'Mosquito', 'Good Knight Refill', 'Good Knight', 'clean', 0, 'मच्छर', 'डास', 'good knight mosquito machhar', 160, 'गुडनाइट', [s('Refill', 85), s('Machine + refill', 110)], 1],
    ['lifeb', 'Bath Soap', 'Lifebuoy Soap', 'Lifebuoy', 'care', 0, 'साबुन', 'साबण', 'lifebuoy soap sabun', 0, 'लाइफबॉय', [s('1 bar', 38), s('Pack of 4', 140, 152)], 1],
    ['santoor', 'Bath Soap', 'Santoor Soap', 'Santoor', 'care', 0, 'साबुन', 'साबण', 'santoor soap', 28, 'संतूर', [s('1 bar', 36), s('Pack of 4', 135, 144)], 1],
    ['colg', 'Toothpaste', 'Colgate Strong Teeth', 'Colgate', 'care', 0, 'टूथपेस्ट', 'टूथपेस्ट', 'colgate toothpaste', 0, 'कोलगेट', [s('100 g', 55), s('200 g', 105, 112), s('2 × 200 g', 199, 224)], 1],
    ['maxf', 'Toothpaste', 'Colgate MaxFresh Red Gel', 'Colgate', 'care', 0, 'टूथपेस्ट', 'टूथपेस्ट', 'colgate maxfresh gel', 355, 'मॅक्स', [s('80 g', 60), s('150 g', 110)], 1],
    ['parach', 'Hair Oil', 'Parachute Coconut Oil', 'Parachute', 'care', 0, 'नारियल तेल', 'खोबरेल तेल', 'parachute coconut oil khobrel', 200, 'पॅराशूट', [s('100 ml', 48), s('200 ml', 95)], 1],
    ['clinic', 'Shampoo', 'Clinic Plus Shampoo', 'Clinic Plus', 'care', 0, 'शैम्पू', 'शॅम्पू', 'clinic plus shampoo', 330, 'क्लिनिक', [s('Sachet', 2), s('175 ml', 115)], 0],
    ['agar', 'Agarbatti', 'Cycle Agarbatti', 'Cycle', 'pooja', 0, 'अगरबत्ती', 'अगरबत्ती', 'agarbatti incense cycle', 270, 'अगरबत्ती', [s('Small', 25), s('Big', 60)], 1],
    ['kapur', 'Kapur', 'Kapur', '', 'pooja', 0, 'कपूर', 'कापूर', 'kapur camphor', 260, 'कापूर', [s('10 g', 20), s('50 g', 85)], 1]
  ];
  const products = P.map(([id, fam, n, b, c, loose, hi, mr, al, h, tl, sz, inShop], i) => ({
    id, fam, n, b, c, loose: !!loose, hi, mr, al, h, tl, inShop: !!inShop, pop: (i * 37) % 100,
    bc: '890' + String(1000000000 + i * 7919).slice(0, 10),
    sz: sz.map((x, k) => ({ ...x, id: id + '-' + k }))
  }));
  // a few out of stock for realism
  products.find(p => p.id === 'amulm').sz[1].st = false;
  products.find(p => p.id === 'paneer').sz[1].st = false;

  const societies = [
    { id: 's1', n: 'UTSAV Homes', area: 'Nashik Pune Highway', km: 0.4, wings: ['A', 'B', 'C', 'D','E'], on: true, cust: 38 },
    { id: 's2', n: 'Gokul Nagar CHS', area: 'Gokul Nagar', km: 1.1, wings: ['A', 'B'], on: true, cust: 22 },
    { id: 's3', n: 'Green Park', area: 'Canada Corner', km: 1.8, wings: ['Tower 1', 'Tower 2'], on: true, cust: 15 },
    { id: 's4', n: 'Sai Krupa Society', area: 'College Road', km: 3.4, wings: ['A', 'B', 'C'], on: false, cust: 4 }
  ];
  const staff = [
    { n: 'Ramesh Pawar', ph: '97654 32109', on: true },
    { n: 'Suresh Gaikwad', ph: '99220 18734', on: true },
    { n: 'Vikas More', ph: '90281 55620', on: false }
  ];
  return { cats, products, societies, staff };
})();
