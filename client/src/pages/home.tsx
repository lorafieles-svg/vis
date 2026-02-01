import * as React from "react";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { 
  TrendingUp, 
  Zap, 
  Sparkles, 
  Star, 
  Check, 
  Phone, 
  Mail, 
  MapPin,
  ChevronRight,
  ArrowRight,
  Play,
  Users,
  Award,
  Clock,
  Target,
  Palette,
  BarChart3,
  MessageSquare
} from "lucide-react";
import { SiWildberries } from "react-icons/si";

import product1 from "@/assets/images/product-1.png";
import product2 from "@/assets/images/product-2.png";
import product3 from "@/assets/images/product-3.png";
import product4 from "@/assets/images/product-4.png";
import product5 from "@/assets/images/product-5.png";
import product6 from "@/assets/images/product-6.png";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5, ease: "easeOut" }
};

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.div
      ref={ref}
      initial="initial"
      animate={isInView ? "animate" : "initial"}
      variants={staggerContainer}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  
  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/80 backdrop-blur-xl shadow-lg" 
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center">
              <Palette className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg hidden sm:block">
              <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                ГРАФИЧЕСКИЙ ДИЗАЙНЕР
              </span>
              <br />
              <span className="text-xs font-medium text-muted-foreground">МАРКЕТПЛЕЙСОВ</span>
            </span>
          </motion.div>
          
          <nav className="hidden md:flex items-center gap-8">
            {[
              { label: "Услуги", id: "services" },
              { label: "Портфолио", id: "portfolio" },
              { label: "Цены", id: "pricing" },
              { label: "Контакты", id: "contact" }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-medium text-foreground/80 hover:text-purple-600 transition-colors relative group"
                data-testid={`nav-${item.id}`}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-500 group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </nav>
          
          <Button 
            onClick={() => scrollToSection("contact")}
            className="bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white border-0"
            data-testid="button-header-contact"
          >
            Заказать
          </Button>
        </div>
      </div>
    </motion.header>
  );
}

function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-300/30 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-pink-300/30 via-transparent to-transparent" />
      
      <motion.div 
        className="absolute top-20 right-10 w-72 h-72 bg-purple-400/20 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div 
        className="absolute bottom-20 left-10 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl"
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div 
        className="absolute top-1/2 left-1/2 w-64 h-64 bg-blue-400/15 rounded-full blur-3xl"
        animate={{ 
          x: [0, 50, 0],
          y: [0, -30, 0],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{ duration: 12, repeat: Infinity }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-purple-200/50 mb-6"
            >
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium text-purple-700">Выделенный стиль, видео, рич-контент</span>
            </motion.div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                ИНФОГРАФИКА
              </span>
              <br />
              <span className="text-foreground">для маркетплейсов</span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Профессиональный дизайн карточек товаров для маркетплейсов. Создаю продающий визуал: инфографику, видео-обзоры и рич-контент, который выделит ваш товар среди конкурентов.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg"
                onClick={() => scrollToSection("contact")}
                className="bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white border-0 shadow-lg shadow-purple-500/25"
                data-testid="button-hero-order"
              >
                Заказать
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("portfolio")}
                className="border-purple-300 hover:bg-purple-50"
                data-testid="button-hero-portfolio"
              >
                <Play className="w-4 h-4 mr-2" />
                Смотреть портфолио
              </Button>
            </div>
            
            <div className="flex items-center gap-8 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">500+</div>
                <div className="text-sm text-muted-foreground">Проектов</div>
              </div>
              <div className="w-px h-12 bg-purple-200" />
              <div className="text-center">
                <div className="text-3xl font-bold text-pink-500">4.9</div>
                <div className="text-sm text-muted-foreground">Рейтинг</div>
              </div>
              <div className="w-px h-12 bg-purple-200" />
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-500">24ч</div>
                <div className="text-sm text-muted-foreground">Срок</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              {[product1, product2, product3, product4].map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.05, zIndex: 10 }}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <img
                    src={img}
                    alt={`Пример работы ${i + 1}`}
                    className="w-full h-auto rounded-2xl shadow-xl"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}

function Services() {
  const services = [
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Увеличение продаж",
      description: "Профессиональный дизайн карточек увеличивает конверсию и продажи на маркетплейсах"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Быстро и качественно",
      description: "Выполнение заказов в кратчайшие сроки без потери качества"
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Уникальная подача",
      description: "Каждый проект создается индивидуально с учетом особенностей вашего товара"
    }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                  Услуги
                </span>
              </h2>
              <p className="text-muted-foreground mb-8 text-lg">
                Полный спектр услуг по созданию визуального контента для Wildberries, Ozon и других маркетплейсов. От дизайна карточки до комплексного оформления магазина.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button 
                  onClick={() => scrollToSection("contact")}
                  className="bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white border-0"
                  data-testid="button-services-order"
                >
                  Заказать
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => scrollToSection("portfolio")}
                  className="border-purple-300"
                  data-testid="button-services-portfolio"
                >
                  Смотреть портфолио
                </Button>
              </div>
            </motion.div>
          </div>
          
          <div className="space-y-4">
            {services.map((service, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                whileHover={{ x: 10 }}
                className="flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100/50"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center text-white flex-shrink-0">
                  {service.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{service.title}</h3>
                  <p className="text-muted-foreground text-sm">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function Portfolio() {
  const products = [product1, product2, product3, product4, product5, product6];
  
  return (
    <section id="portfolio" className="py-24 bg-gradient-to-br from-purple-50 via-white to-pink-50 relative overflow-hidden">
      <motion.div 
        className="absolute top-10 right-20 w-64 h-64 bg-purple-300/20 rounded-full blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                Портфолио
              </span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Примеры работ для различных категорий товаров на маркетплейсах
            </p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {products.map((img, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                whileHover={{ scale: 1.05, y: -10 }}
                className="relative group cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 to-pink-500/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-300" />
                <div className="relative overflow-hidden rounded-2xl shadow-lg group-hover:shadow-2xl transition-shadow duration-300">
                  <img
                    src={img}
                    alt={`Работа ${i + 1}`}
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-white font-medium">Смотреть</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { step: "Шаг 1", title: "Заполняете бриф с информацией о товаре и ваших пожеланиях" },
    { step: "Шаг 2", title: "Создаю первый вариант дизайна карточки" },
    { step: "Шаг 3", title: "Вносим правки до полного согласования" },
    { step: "Шаг 4", title: "Получаете готовые файлы в нужных форматах" }
  ];
  
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                Процесс
              </span>
            </h2>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="relative"
              >
                <Card className="p-6 h-full bg-gradient-to-br from-purple-50 to-pink-50 border-purple-100/50 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center text-white font-bold mb-4">
                    {i + 1}
                  </div>
                  <h3 className="font-semibold text-purple-600 mb-2">{item.step}</h3>
                  <p className="text-sm text-muted-foreground">{item.title}</p>
                </Card>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                    <ChevronRight className="w-6 h-6 text-purple-300" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function Advantages() {
  const advantages = [
    "Увеличение конверсии в продажи",
    "Выделение среди конкурентов",
    "Профессиональное качество",
    "Быстрые сроки выполнения",
    "Индивидуальный подход",
    "Современные тренды дизайна",
    "Адаптация под требования площадок",
    "Неограниченные правки",
    "Работа под ключ",
    "Гарантия результата"
  ];
  
  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                Преимущства
              </span>
            </h2>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {advantages.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                whileHover={{ x: 5 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-white/60 backdrop-blur-sm border border-purple-100/50"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-foreground">{item}</span>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    {
      name: "Ирина Соколова",
      rating: 5,
      text: "Заказала оформление карточек для косметики. Результат превзошел все ожидания — продажи выросли на 40% за первый месяц!"
    },
    {
      name: "Алексей Морозов",
      rating: 5,
      text: "Профессиональный подход и отличное понимание специфики маркетплейсов. Рекомендую всем продавцам на Wildberries!"
    },
    {
      name: "Марина Кузнецова",
      rating: 5,
      text: "Быстро, качественно и с душой! Карточки товаров теперь привлекают внимание и конвертируют в покупки."
    }
  ];
  
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                Тестимониллы
              </span>
            </h2>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
              >
                <Card className="p-6 h-full bg-gradient-to-br from-orange-50 to-yellow-50 border-orange-100/50">
                  <div className="flex gap-1 mb-4">
                    {[...Array(item.rating)].map((_, j) => (
                      <Star key={j} className="w-5 h-5 fill-orange-400 text-orange-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">{item.text}</p>
                  <div className="font-medium text-foreground">{item.name}</div>
                </Card>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function Pricing() {
  const plans = [
    {
      name: "Карточка",
      subname: "базовый пакет",
      price: "3 500",
      features: [
        "Дизайн главного фото",
        "До 5 инфографик",
        "2 варианта концепции",
        "Исходники в PSD",
        "Правки до согласования"
      ]
    },
    {
      name: "Видео",
      subname: "презентация товара",
      price: "7 500",
      features: [
        "Видео до 60 секунд",
        "Анимированная графика",
        "Озвучка при необходимости",
        "Адаптация под площадку",
        "Неограниченные правки"
      ],
      popular: true
    },
    {
      name: "Рич-контент",
      subname: "расширенное описание",
      price: "5 000",
      features: [
        "A+ контент для карточки",
        "Дизайн всех блоков",
        "Верстка под требования",
        "Мобильная версия",
        "Готовый HTML-код"
      ]
    }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  
  return (
    <section id="pricing" className="py-24 bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                Цены
              </span>
            </h2>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`relative ${plan.popular ? 'z-10' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-sm font-medium rounded-full">
                    Популярный
                  </div>
                )}
                <Card className={`p-6 h-full ${plan.popular ? 'border-2 border-orange-300 shadow-xl' : 'border-orange-100/50'}`}>
                  <div className="text-center mb-6">
                    <h3 className="font-bold text-xl mb-1">{plan.name}</h3>
                    <p className="text-sm text-muted-foreground">{plan.subname}</p>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-orange-500">{plan.price}</span>
                      <span className="text-muted-foreground"> руб.</span>
                    </div>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    onClick={() => scrollToSection("contact")}
                    className={`w-full ${plan.popular ? 'bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white border-0' : 'variant-outline border-orange-300'}`}
                    variant={plan.popular ? "default" : "outline"}
                    data-testid={`button-pricing-${i}`}
                  >
                    Заказать
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    message: ""
  });
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        toast({
          title: "Заявка отправлена!",
          description: "Мы свяжемся с вами в ближайшее время.",
        });
        setFormData({ name: "", contact: "", message: "" });
      } else {
        throw new Error("Failed to submit");
      }
    } catch {
      toast({
        title: "Ошибка",
        description: "Не удалось отправить заявку. Попробуйте позже.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                  Контакт
                </span>
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input
                    placeholder="Имя"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="border-purple-200 focus:border-purple-400"
                    data-testid="input-contact-name"
                  />
                </div>
                <div>
                  <Input
                    placeholder="Контактная информация"
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    required
                    className="border-purple-200 focus:border-purple-400"
                    data-testid="input-contact-info"
                  />
                </div>
                <div>
                  <Textarea
                    placeholder="Сообщение"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="border-purple-200 focus:border-purple-400"
                    data-testid="input-contact-message"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white border-0"
                  data-testid="button-contact-submit"
                >
                  {isSubmitting ? "Отправка..." : "Заказать"}
                </Button>
              </form>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="space-y-6">
              <h3 className="text-xl font-bold mb-6">Контактная информация</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Телефон</div>
                    <div className="font-medium">+7 (735) 932 17 50</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Email</div>
                    <div className="font-medium">info@ilapinewebico.ru</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Адрес</div>
                    <div className="font-medium">nonmaeaskmate.ru</div>
                  </div>
                </div>
              </div>
              
              <div className="pt-6">
                <div className="text-sm text-muted-foreground mb-3">Социальные сети</div>
                <div className="flex gap-3">
                  <a href="#" className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600 hover:bg-purple-200 transition-colors" data-testid="link-social-1">
                    <MessageSquare className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-lg bg-pink-100 flex items-center justify-center text-pink-600 hover:bg-pink-200 transition-colors" data-testid="link-social-2">
                    <Users className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 bg-gradient-to-br from-purple-900 via-purple-800 to-pink-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center">
              <Palette className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg">
              ГРАФИЧЕСКИЙ ДИЗАЙНЕР
            </span>
          </div>
          
          <div className="text-center">
            <div className="text-sm text-white/70 mb-2">Работаем с маркетплейсами</div>
            <div className="flex justify-center items-center gap-4">
              <div className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur text-sm font-medium">
                Wildberries
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur text-sm font-medium">
                OZON
              </div>
            </div>
          </div>
          
          <div className="text-right text-sm text-white/70">
            <div>Услуги | Портфолио | Цены | Контакты</div>
            <div className="mt-2">Дизайн карточек для маркетплейсов</div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm text-white/50">
          © 2025 Графический дизайнер маркетплейсов. Все права защищены.
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <Portfolio />
      <Process />
      <Advantages />
      <Testimonials />
      <Pricing />
      <Contact />
      <Footer />
    </div>
  );
}
