import React from "react";
import "./SubNav.css";

const categories = [
  {
    label: "Women Ethnic",
    submenu: [
      { heading: "Sarees", items: ["All Sarees","Silk Sarees","Banarasi Silk Sarees","Cotton Sarees","Georgette Sarees","Chiffon Sarees","Heavy Work Sarees","Net Sarees"] },
      { heading: "Kurtis", items: ["All Kurtis","Anarkali Kurtis","Rayon Kurtis","Cotton Kurtis","Chikankari Kurtis"] },
      { heading: "Kurta Sets", items: ["All Kurta Sets","Kurta Palazzo Sets","Rayon Kurta Sets","Kurta Pant Sets","Cotton Kurta Sets","Sharara Sets"] },
      { heading: "Dupatta Sets", items: ["Cotton Sets","Rayon Sets","Printed Sets"] },
      { heading: "Suits & Dress Material", items: ["All Suits & Dress Material","Cotton Suits","Embroidered Suits","Crepe Suits","Silk Suits","Patiala Suits"] },
      { heading: "Lehengas", items: ["Lehenga Cholis","Net Lehenga","Bridal Lehenga"] },
      { heading: "Other Ethnic", items: ["Blouses","Dupattas","Lehanga","Gown","Skirts & Bottomwear","Islamic Fashion","Petticoats"] },
    ],
  },
  {
    label: "Women Western",
    submenu: [
      { heading: "Topwear", items: ["All Topwear","Tops","Dresses","T-shirts","Jumpsuits"] },
      { heading: "Bottomwear", items: ["All Bottomwear","Jeans & Jeggings","Palazzos","Shorts","Skirts"] },
      { heading: "Innerwear", items: ["Bra","Women Innerwear","Briefs"] },
      { heading: "Sleepwear", items: ["Nightsuits","Women Nightdress"] },
      { heading: "Maternity Wear", items: ["All Maternity & Feedingwear","Maternity Kurtis & Dresses"] },
      { heading: "Sports Wear", items: ["All Women Sportwear","Sports Bra"] },
    ],
  },
  {
    label: "Men",
    submenu: [
      { heading: "Top Wear", items: ["All Top Wear","Tshirts","Shirts","Winter Wear","Jackets","Sweater and Sweatshirts"] },
      { heading: "Bottom Wear", items: ["All Bottomwear","Jeans","Trousers","Shorts"] },
      { heading: "Track Pants", items: ["All Bottomwear","Track Pants"] },
      { heading: "Men Accessories", items: ["All Men Accessories","Watches","Belts & Wallets","Jewellery","Bags"] },
      { heading: "Men Footwear", items: ["Men Footwear","Casual Shoes","Sports Shoes","Flip Flops & Sandals","Formal Shoes","Loafers"] },
      { heading: "Ethnic Wear", items: ["Kurtas Sets","Ethnic Jackets","Bottomwear"] },
      { heading: "Inner & Sleep Wear", items: ["All Inner & Sleep Wear","Boxers","Underwears"] },
    ],
  },
  {
    label: "Kids",
    submenu: [
      { heading: "Boys & Girls 2+ Years", items: ["Dresses","Boys Sets","Girls Sets","Ethnicwear","Nightwear","Winter Wear","Top Wear","Bottomwear"] },
      { heading: "Infant 0-2 Years", items: ["Rompers","Baby Sets","Ethnicwear"] },
      { heading: "Toys & Accessories", items: ["Soft Toys","Footwear","Stationery","Watches","Bags & Backpacks"] },
      { heading: "Baby Care", items: ["Baby Bedding & Accessories","All Baby Care","Newborn Care"] },
    ],
  },
  {
    label: "Home & Kitchen",
    submenu: [
      { heading: "Kitchen & Appliances", items: ["View All","Kitchen Tools","Storage & Organizers","Appliances","Cookware","Dinnerware","Bakeware","Glasses & Barware"] },
      { heading: "Home Furnishing", items: ["Bedsheets","Curtains & Sheers","Pillows, Cushions & Covers","Cushions & Cushion Covers","Carpets & Doormats","Mattress Protectors","Sofa & Diwan Sets","Towels & Bathrobes","Blankets, Quilts & Dohars"] },
      { heading: "Home Decor", items: ["All Home Decor","Appliances Covers","Clocks","Storage & Organizers","Showpieces","Paintings & Photoframes","Stickers & Wallpapers","Lights","Gifts & Mugs"] },
      { heading: "Kitchen & Dining", items: ["Kitchen Storage","Cookware & Bakeware"] },
      { heading: "Home Improvement", items: ["All Home Essentials","Cleaning Supplies","Gardening","Bathroom Accessories","Insect Protection","HomeTools"] },
    ],
  },
  {
    label: "Beauty & Health",
    submenu: [
      { heading: "Make up", items: ["Face","Eyes","Lips","Nails","Make up Kits","Brushes & Tools","Makeup Accessories"] },
      { heading: "Skincare", items: ["View All","Face Masks & Peels","Facecare","Haircare","Bath & Shower"] },
      { heading: "Baby & Mom", items: ["Baby Personal Care","Mom Care"] },
      { heading: "Mens Care", items: ["Beard Care","Fragrances for Men"] },
      { heading: "Healthcare", items: ["Ear Buds & Cleaners","Condoms","Sanitary Pads","Dental Care","Weight Management","Health Monitors"] },
    ],
  },
  {
    label: "Jewellery & Accessories",
    submenu: [
      { heading: "Jewellery", items: ["All Jewellery","Jewellery Set","Earrings & Studs","Mangalsutras","Bangles","Necklaces","Rings","Kamarbandh & Maangtika","Anklets","Men Jewellery","Oxidised"] },
      { heading: "Men Accessories", items: ["View All","Watches","Belts & Wallets","Caps & Hats"] },
      { heading: "Women Accessory", items: ["Watches","Hair Accessories","Sunglasses","Socks","Scarves and Stoles"] },
    ],
  },
  {
    label: "Bags & Footwear",
    submenu: [
      { heading: "Women Bags", items: ["All Women Bags","Handbags","Clutches","Slingbags","Wallets","Backpacks"] },
      { heading: "Men Bags", items: ["Men Wallets","Crossbody Bags & Sling Bags","Waist Bags"] },
      { heading: "Travel Bags, Luggage and Accessories", items: ["View All","Duffel & Trolley Bags"] },
      { heading: "Men Footwear", items: ["Sports Shoes","Casual Shoes","Formal Shoes","Sandals","Loafers"] },
      { heading: "Women Footwear", items: ["Flats","View All","Bellies","Heals and Sandals","Boots","Flipflops & Slippers"] },
      { heading: "Kids Footwear", items: ["View All","Boys Shoes","Girls Shoes","Casual Shoes","Flipflops & Slippers","Sandals"] },
    ],
  },
  {
    label: "Electronics",
    submenu: [
      { heading: "Audio", items: ["Bluetooth Headphone & Earphones","Wired Headphones & Earphones","Speakers"] },
      { heading: "Mobile & Accessories", items: ["Smartwatches","Mobile Holders","Mobile cases and covers","Mobile Chargers","Mobile & Accessories - View All"] },
      { heading: "Smart Wearables", items: ["VR Box","Tripod","Microphone","Photo & Video Accessories"] },
    ],
  },
  {
    label: "Sports",
    submenu: [
      { heading: "Fitness", items: ["Yoga","Hand Grip Strengthener","Tummy trimmers","Skipping Ropes","Sweat Belts"] },
      { heading: "Sports", items: ["Badminton","Skating","Football","Cricket"] },
    ],
  },
  {
    label: "Sports",
    submenu: [
      { heading: "Fitness", items: ["Yoga","Hand Grip Strengthener","Tummy trimmers","Skipping Ropes","Sweat Belts"] },
      { heading: "Sports", items: ["Badminton","Skating","Football","Cricket"] },
    ],
  },
  {
    label: "Sports",
    submenu: [
      { heading: "Fitness", items: ["Yoga","Hand Grip Strengthener","Tummy trimmers","Skipping Ropes","Sweat Belts"] },
      { heading: "Sports", items: ["Badminton","Skating","Football","Cricket"] },
    ],
  },
];

const SubNav = () => {
  return (
    <nav className="sub-nav" aria-label="Top categories">
      <ul className="sub-nav-list">
        {categories.map((cat) => (
          <li key={cat.label} className="sub-nav-item">
            <button className="cat-label" type="button" aria-haspopup="true">
              {cat.label}
            </button>
            <div className="submenu" role="menu" aria-hidden="true">
              <div className="submenu-inner">
                {cat.submenu.map((section) => (
                  <div key={section.heading} className="submenu-column">
                    <h4 className="submenu-heading">{section.heading}</h4>
                    <ul className="submenu-list">
                      {section.items.map((it) => (
                        <li key={it} className="submenu-item-link">
                          <a href="#">{it}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default SubNav;
