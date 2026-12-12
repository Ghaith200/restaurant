"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Clock3, MapPin, Menu as MenuIcon, Phone, UtensilsCrossed, X } from "lucide-react";
import heroBoard from "../assets/images/slide_1.jpg";
import heroBurger from "../assets/images/slide_2.jpg";
import heroPasta from "../assets/images/slide_3.jpg";
import promoBreakfast from "../assets/images/promo_slide_2.jpg";
import promoPasta from "../assets/images/promo_slide_3.jpg";
import specialRoast from "../assets/images/blog_1.jpg";
import galleryTable from "../assets/images/promotions_area_bg_1.jpg";
import galleryIngredients from "../assets/images/footer_bg_2.jpg";
import gallerySupper from "../assets/images/promotions_area_bg_3.jpg";
import galleryCoffee from "../assets/images/blog_3.jpg";
import chefOne from "../assets/images/team-1.jpg";
import chefTwo from "../assets/images/team-2.jpg";
import chefThree from "../assets/images/team-3.jpg";
import chefFour from "../assets/images/team-4.jpg";
import chefFive from "../assets/images/team-5.jpg";
import newsOne from "../assets/images/blog-1.jpg";
import newsTwo from "../assets/images/blog-2.jpg";
import newsThree from "../assets/images/blog-3.jpg";
import dishRoast from "../assets/images/menu_1.jpg";
import dishSalad from "../assets/images/menu_3.jpg";
import dishPavlova from "../assets/images/menu_5.jpg";
import dishJuice from "../assets/images/menu_4.jpg";
import dishBreakfastBowl from "../assets/images/blog-3.jpg";
import dishPancakes from "../assets/images/promotions_area_bg_2.jpg";
import dishBurger from "../assets/images/slide_2.jpg";
import dishPasta from "../assets/images/slide_3.jpg";
import dishCoffee from "../assets/images/blog_3.jpg";

const slides = [
  { image: heroBurger, eyebrow: "MADE WITH LOVE, SERVED WITH JOY", script: "Our Menus", title: <>A LITTLE TASTE<br />OF <strong>HAPPINESS.</strong></>, action: "EXPLORE THE MENU" },
  { image: heroPasta, eyebrow: "FRESH INGREDIENTS, EVERY DAY", script: "Made Fresh", title: <>GOOD FOOD.<br /><strong>GOOD MOOD.</strong></>, action: "DISCOVER OUR MENU" },
  { image: heroBoard, eyebrow: "GATHER AROUND SOMETHING GOOD", script: "Welcome Home", title: <>YOUR TABLE<br />IS <strong>WAITING.</strong></>, action: "BOOK YOUR TABLE" },
];

const categories = ["All", "Breakfast", "Lunch", "Dinner", "Drinks", "Coffee", "Snacks"] as const;
type Category = (typeof categories)[number];
const navigationLinks = [
  ["Home", "#home"],
  ["Our story", "#story"],
  ["Specials", "#specials"],
  ["Menu", "#menu"],
  ["Our chefs", "#chefs"],
  ["Journal", "#journal"],
  ["Gallery", "#gallery"],
] as const;
type Dish = {
  name: string;
  description: string;
  price: string;
  category: Category;
  image: typeof dishRoast;
  imageAlt: string;
  imagePosition?: string;
};
const dishes: Dish[] = [
  { name: "Sunday Roast Chicken", description: "Herb jus · crispy potatoes · garden greens", price: "$22", category: "Dinner", image: dishRoast, imageAlt: "Golden roasted chicken served with grains and greens" },
  { name: "Garden Breakfast Bowl", description: "Soft eggs · greens · parmesan · sourdough", price: "$18", category: "Breakfast", image: dishBreakfastBowl, imageAlt: "Fresh greens and cheese arranged in small bowls" },
  { name: "Market Garden Salad", description: "Seasonal leaves · whipped feta · lemon", price: "$16", category: "Lunch", image: dishSalad, imageAlt: "Fresh green salad with vegetables and citrus" },
  { name: "Buttermilk Pancakes", description: "Brown butter · seasonal berries · maple", price: "$17", category: "Breakfast", image: dishPancakes, imageAlt: "A stack of golden buttermilk pancakes" },
  { name: "Berry & Cream Pavlova", description: "Fresh berries · vanilla cream · mint", price: "$14", category: "Snacks", image: dishPavlova, imageAlt: "Berry-topped cupcakes with cream" },
  { name: "House-Made Beef Burger", description: "Aged cheddar · tomato relish · fries", price: "$24", category: "Lunch", image: dishBurger, imageAlt: "House-made burger served with golden fries", imagePosition: "20% center" },
  { name: "Fresh Tomato Pasta", description: "Slow-roasted tomato · basil · parmesan", price: "$19", category: "Dinner", image: dishPasta, imageAlt: "Fresh tomato pasta with basil" },
  { name: "Cold-Pressed Watermelon", description: "Watermelon · lime · garden mint", price: "$9", category: "Drinks", image: dishJuice, imageAlt: "Fresh watermelon juice with berries" },
  { name: "Crispy Rosemary Fries", description: "Rosemary salt · house-made aioli", price: "$10", category: "Snacks", image: dishBurger, imageAlt: "Golden fries served with a burger", imagePosition: "90% center" },
  { name: "Vanilla Oat Latte", description: "Double espresso · silky oat milk", price: "$8", category: "Coffee", image: dishCoffee, imageAlt: "Two cups of coffee with latte art" },
];

function shuffleDishes(items: Dish[]) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

const chefs = [
  { name: "Marco Angelini", role: "Head Chef", image: chefOne },
  { name: "Angel Meskat", role: "Pastry Chef", image: chefTwo },
  { name: "Jon Doe", role: "Sous Chef", image: chefThree },
  { name: "Angel Di Maria", role: "Chef de Cuisine", image: chefFour },
  { name: "Park Ji Sung", role: "Grill Chef", image: chefFive },
];

const stories = [
  { title: "A little something for your weekend table", image: newsOne, date: "JUNE 12, 2025" },
  { title: "Good food is even better when it is shared", image: newsTwo, date: "MAY 28, 2025" },
  { title: "A fresh new season on the My Chief menu", image: newsThree, date: "MAY 08, 2025" },
];

const gallery = [
  { image: galleryTable, label: "A table set with fresh bread and seasonal accompaniments" },
  { image: gallerySupper, label: "A sizzling pan from the evening menu" },
  { image: galleryCoffee, label: "Coffee served at the neighbourhood table" },
  { image: galleryIngredients, label: "Seasonal ingredients prepared in the kitchen" },
];

function SectionTitle({ script, title, light = false }: { script: string; title: string; light?: boolean }) {
  return (
    <div className={`section-title${light ? " section-title--light" : ""}`}>
      <span>{script}</span>
      <h2>{title}</h2>
      <i aria-hidden="true"><b /></i>
    </div>
  );
}

export default function HomePageContent() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [menuItems, setMenuItems] = useState(dishes);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = navigationLinks
      .map(([, href]) => document.getElementById(href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        const active = visibleSections.sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
        if (active) setActiveSection(active.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const changeSlide = (direction: number) => {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length);
  };
  const selectCategory = (category: Category) => {
    setActiveCategory(category);
    setMenuItems(shuffleDishes(dishes));
  };
  const filteredDishes = activeCategory === "All" ? menuItems : menuItems.filter((dish) => dish.category === activeCategory);

  return (
    <main id="page-content">
      <div className="topline">
        <div className="topline__inner">
          <div className="topline__details"><a href="mailto:hello@mychief.com">✉ <span>hello@mychief.com</span></a><a href="tel:+18002345678"><Phone size={12} /> <span>+1 800 234 5678</span></a></div>
          <div className="topline__right"><span>FOLLOW OUR TABLE</span><a href="#gallery" aria-label="Instagram">ig</a><a href="#gallery" aria-label="Facebook">f</a><a className="topline__book" href="#reservation">BOOK A TABLE</a></div>
        </div>
      </div>

      <header className="site-header">
        <div className="site-header__inner">
          <a className="brand" href="#home" aria-label="My Chief home">
            <UtensilsCrossed className="brand__icon" size={25} strokeWidth={1.5} />
            <span className="brand__name">MY CHIEF</span>
          </a>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={23} /> : <MenuIcon size={23} />}
          </button>
          <nav id="primary-navigation" className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
            {navigationLinks.map(([label, href]) => {
              const sectionId = href.slice(1);
              return (
                <a
                  className={activeSection === sectionId ? "is-active" : undefined}
                  href={href}
                  key={href}
                  aria-current={activeSection === sectionId ? "location" : undefined}
                  onClick={() => {
                    setMenuOpen(false);
                    setActiveSection(sectionId);
                  }}
                >
                  {label}
                </a>
              );
            })}
            <a className="main-nav__mobile-book" href="#reservation" onClick={() => setMenuOpen(false)}>Book a table <ArrowUpRight size={15} /></a>
          </nav>
          <a className="header-book" href="#reservation">BOOK A TABLE <ArrowUpRight size={15} /></a>
        </div>
      </header>

      <section className="hero" id="home" aria-label="Welcome to My Chief">
        {slides.map((slide, index) => (
          <div className={`hero__slide${activeSlide === index ? " is-active" : ""}`} key={index} aria-hidden={activeSlide !== index}>
            <Image className="hero__image" src={slide.image} alt="" fill loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : undefined} sizes="100vw" />
            <div className="hero__shade" />
            <div className="hero__content" key={activeSlide === index ? index : `hidden-${index}`}>
              <span className="hero__eyebrow">{slide.eyebrow}</span>
              <p className="hero__script">{slide.script}</p>
              <h1>{slide.title}</h1>
              <a className="outline-button" href={index === 2 ? "#reservation" : "#menu"}>{slide.action}<ArrowUpRight size={14} /></a>
            </div>
          </div>
        ))}
        <button className="hero__arrow hero__arrow--left" onClick={() => changeSlide(-1)} aria-label="Previous slide"><ArrowLeft /></button>
        <button className="hero__arrow hero__arrow--right" onClick={() => changeSlide(1)} aria-label="Next slide"><ArrowRight /></button>
        <div className="hero__dots" role="group" aria-label="Choose a slide">
          {slides.map((slide, index) => <button key={slide.eyebrow} className={activeSlide === index ? "is-active" : ""} onClick={() => setActiveSlide(index)} aria-label={`Show slide ${index + 1}`} aria-pressed={activeSlide === index} />)}
        </div>
        <a className="hero__scroll" href="#story"><span>SCROLL TO DISCOVER</span><ArrowDown size={15} /></a>
      </section>

      <section className="story section" id="story">
        <div className="container">
          <div className="story__intro reveal">
            <SectionTitle script="A seat at our table" title="Our Story" />
            <div className="story__copy">
              <p className="story__lead">Good food brings us together. The best meals make us feel right at home.</p>
              <p>At My Chief, we believe a memorable meal starts long before the first bite. It starts with fresh ingredients, a little imagination, and the joy of gathering around the table. Our kitchen brings familiar favourites and new discoveries together, made with care and served with a warm welcome.</p>
              <p>Come as you are. There&apos;s always room for one more.</p>
            </div>
          </div>
          <div className="story__facts reveal">
            <div><UtensilsCrossed size={21} /><span>MADE FRESH</span><p>Thoughtful ingredients, cooked from scratch.</p></div>
            <div><Clock3 size={21} /><span>ALL DAY, EVERY DAY</span><p>Stop in for a slow brunch or a long dinner.</p></div>
            <div><MapPin size={21} /><span>YOUR LOCAL TABLE</span><p>A friendly neighbourhood place to gather.</p></div>
          </div>
        </div>
      </section>

      <section className="specials section" id="specials">
        <div className="container">
          <SectionTitle script="A little something extra" title="Special Package" />
          <div className="specials__grid">
            <article className="special-card special-card--feature reveal">
              <div className="special-card__photo"><Image src={specialRoast} alt="A slow-roasted centrepiece served with garden greens" fill sizes="(max-width: 700px) 100vw, 55vw" /></div>
              <div className="special-card__note">
                <span className="special-card__tag">SUNDAY TABLE</span>
                <h3>A roast made<br />for sharing.</h3>
                <p>Slow-roasted with care, served with seasonal greens, and best enjoyed with everyone around the table.</p>
                <a className="text-link" href="#menu">FIND YOUR FAVOURITE <ArrowUpRight size={14} /></a>
              </div>
            </article>
            <article className="special-card special-card--small reveal">
              <div className="special-card__photo"><Image src={promoBreakfast} alt="Freshly made breakfast pancakes" fill sizes="(max-width: 700px) 100vw, 42vw" /></div>
              <div className="special-card__caption"><span>THE SLOW MORNING</span><h3>Brunch made<br />for lingering.</h3><a href="#menu" aria-label="See the brunch menu"><ArrowUpRight /></a></div>
            </article>
            <article className="special-card special-card--small reveal">
              <div className="special-card__photo"><Image src={promoPasta} alt="A charcuterie board arranged for sharing" fill sizes="(max-width: 700px) 100vw, 42vw" /></div>
              <div className="special-card__caption"><span>MADE FOR SHARING</span><h3>The chef&apos;s<br />board.</h3><a href="#menu" aria-label="See the menu"><ArrowUpRight /></a></div>
            </article>
          </div>
        </div>
      </section>

      <section className="menu-section section" id="menu">
        <div className="container">
          <div className="menu-section__heading reveal"><SectionTitle script="From our kitchen to your table" title="Today&apos;s Menu" /></div>
          <div className="menu-filters reveal" role="group" aria-label="Filter menu by category">
            {categories.map((category) => <button className={activeCategory === category ? "is-active" : ""} key={category} type="button" onClick={() => selectCategory(category)} aria-pressed={activeCategory === category}>{category}</button>)}
          </div>
          <div className="dish-grid" key={activeCategory} aria-live="polite">
            {filteredDishes.map((dish, index) => (
              <article className="dish" key={dish.name} style={{ animationDelay: `${index * 65}ms` }}>
                <div className="dish__photo">
                  <Image src={dish.image} alt={dish.imageAlt} fill sizes="(max-width: 680px) 76px, 88px" style={dish.imagePosition ? { objectPosition: dish.imagePosition } : undefined} />
                </div>
                <div className="dish__info"><span className="dish__category">{dish.category}</span><h3>{dish.name}</h3><p>{dish.description}</p></div>
                <span className="dish__price">{dish.price}</span>
              </article>
            ))}
          </div>
          <a className="menu-download" href="#reservation">MAKE A NIGHT OF IT <ArrowUpRight size={14} /></a>
        </div>
      </section>

      <section className="reservation section" id="reservation">
        <div className="container reservation__inner reveal">
          <div className="reservation__intro"><span className="reservation__eyebrow">GOOD FOOD. GREAT COMPANY.</span><h2>There&apos;s a place<br />for you <em>at our table.</em></h2><p>Celebrating something or just fancy a lovely meal? We&apos;ll save you a seat.</p><div className="reservation__hours"><span><Clock3 size={16} /> MON – SUN, 9 AM – 10 PM</span><span><Phone size={16} /> +1 800 234 5678</span></div></div>
          <form className="reservation-form" action="mailto:reservations@mychief.com" method="post" encType="text/plain">
            <span className="reservation-form__eyebrow">WE&apos;LL GET THE TABLE READY</span>
            <h3>Book a table</h3>
            <label>Your name<input name="Name" type="text" autoComplete="name" placeholder="How should we greet you?" required /></label>
            <div className="reservation-form__row"><label>Date<input name="Date" type="date" required /></label><label>Time<input name="Time" type="time" required /></label></div>
            <label>Party size<select name="Guests" defaultValue="2 guests"><option>1 guest</option><option>2 guests</option><option>3 guests</option><option>4 guests</option><option>5 guests</option><option>6+ guests</option></select></label>
            <button type="submit">REQUEST A TABLE <ArrowUpRight size={15} /></button>
            <p className="reservation-form__note">Your email app will open with your reservation request.</p>
          </form>
        </div>
      </section>

      <section className="chefs section" id="chefs">
        <div className="container">
          <SectionTitle script="A few familiar faces" title="Our Chefs" />
          <div className="chef-grid">
            {chefs.map((chef, index) => <article className="chef reveal" key={chef.name} style={{ transitionDelay: `${index * 65}ms` }}><div className="chef__photo"><Image src={chef.image} alt={chef.name} fill sizes="(max-width: 600px) 45vw, 19vw" /></div><h3>{chef.name}</h3><p>{chef.role}</p></article>)}
          </div>
        </div>
      </section>

      <section className="journal section" id="journal">
        <div className="container">
          <SectionTitle script="Notes from our neighbourhood" title="Latest News" light />
          <div className="journal-grid">{stories.map((story, index) => <article className="journal-card reveal" key={story.title} style={{ transitionDelay: `${index * 90}ms` }}><a className="journal-card__image" href="#story"><Image src={story.image} alt="" fill sizes="(max-width: 700px) 100vw, 33vw" /></a><div className="journal-card__body"><span>{story.date} <i /> 3 MIN READ</span><h3>{story.title}</h3><a href="#story">READ THE STORY <ArrowUpRight size={13} /></a></div></article>)}</div>
        </div>
      </section>

      <section className="gallery section" id="gallery">
        <div className="container">
          <SectionTitle script="Little moments, lovely meals" title="Gallery" />
          <div className="gallery-grid">{gallery.map((item, index) => <a className={`gallery-tile gallery-tile--${index + 1} reveal`} href={item.image.src} target="_blank" rel="noreferrer" key={item.label} aria-label={`Open photo: ${item.label}`}><Image src={item.image} alt={item.label} fill sizes="(max-width: 600px) 50vw, 25vw" /><span><ArrowUpRight size={19} /></span></a>)}</div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand"><a className="footer-brand__link" href="#home" aria-label="My Chief home"><UtensilsCrossed size={26} strokeWidth={1.5} /><strong>MY CHIEF</strong></a><p>Gather round for something good.<br />Good food, made with a little more heart.</p></div>
            <div className="footer-column"><span>EXPLORE</span><a href="#story">Our Story</a><a href="#menu">Our Menu</a><a href="#chefs">Our Chefs</a><a href="#journal">Journal</a></div>
            <div className="footer-column"><span>COME ON IN</span><p>Monday – Sunday<br />9:00 am – 10:00 pm</p><p><MapPin size={14} /> 20 Floor, Queensland Victoria Building</p></div>
            <div className="footer-column"><span>SAY HELLO</span><a href="tel:+18002345678">+1 800 234 5678</a><a href="mailto:hello@mychief.com">hello@mychief.com</a><div className="footer-social"><a href="#gallery" aria-label="Instagram">ig</a><a href="#gallery" aria-label="Facebook">f</a></div></div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} MY CHIEF. MADE WITH LOVE.</span><a href="#home">BACK TO THE TOP ↑</a><span>GOOD FOOD BRINGS US TOGETHER.</span></div>
        </div>
      </footer>
    </main>
  );
}
