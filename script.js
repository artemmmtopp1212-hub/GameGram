(() => {
  // Mobile menu toggle
  const burger = document.getElementById("burger");
  const mobileMenu = document.getElementById("mobileMenu");

  if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
      const isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      burger.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.hidden = true;
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // FAQ accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const wasOpen = item.classList.contains("open");
      faqItems.forEach((other) => {
        other.classList.remove("open");
        const otherBtn = other.querySelector(".faq-trigger");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });

      if (!wasOpen) {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Interactive chat preview
  const chats = {
    friends: {
      title: "Друзья",
      subtitle: "5 участников • 3 в сети",
      avatar: "ДР",
      avatarClass: "av-blue",
      messages: [
        { type: "in", author: "Макс", text: "Привет! 👋 Уже поставил GameGram?" },
        { type: "out", text: "Да, только что скачал APK — работает очень шустро!" },
        { type: "in", author: "Алина", text: "Отлично! Погнали вечером в голосовой и соберёмся в группе." }
      ]
    },
    gaming: {
      title: "Игровой чат",
      subtitle: "42 участника • 14 в сети",
      avatar: "ИЧ",
      avatarClass: "av-purple",
      messages: [
        { type: "in", author: "Кеша", text: "Кто в пати через 10 минут?" },
        { type: "out", text: "Я готов, кидайте инвайт." },
        { type: "in", author: "Ден", text: "Отлично! Собираем полный стак." }
      ]
    },
    news: {
      title: "Новости GameGram",
      subtitle: "Официальный канал • @Game_Grams",
      avatar: "НВ",
      avatarClass: "av-cyan",
      messages: [
        { type: "in", author: "GameGram", text: "Вышла версия 1.0 для Android! Доступны личные чаты, группы, каналы и обмен файлами." },
        { type: "in", author: "GameGram", text: "Регистрация уже открыта через бота @Gamegrams_bot." }
      ]
    },
    music: {
      title: "Музыка",
      subtitle: "18 участников • плейлисты",
      avatar: "МЗ",
      avatarClass: "av-emerald",
      messages: [
        { type: "in", author: "DJ_K", text: "Скинул новый ночной синтвейв для каток 🎵" },
        { type: "out", text: "Забрал в избранное, огонь!" }
      ]
    }
  };

  let currentChatKey = "friends";

  const chatList = document.getElementById("chatList");
  const chatMessages = document.getElementById("chatMessages");
  const activeTitle = document.getElementById("activeTitle");
  const activeSubtitle = document.getElementById("activeSubtitle");
  const activeAvatar = document.getElementById("activeAvatar");
  const demoForm = document.getElementById("demoForm");
  const demoInput = document.getElementById("demoInput");

  function renderChat(key) {
    const chat = chats[key];
    if (!chat || !chatMessages) return;

    currentChatKey = key;
    activeTitle.textContent = chat.title;
    activeSubtitle.textContent = chat.subtitle;
    activeAvatar.textContent = chat.avatar;
    activeAvatar.className = `avatar ${chat.avatarClass}`;

    chatMessages.innerHTML = "";
    chat.messages.forEach((msg) => {
      const bubble = document.createElement("div");
      bubble.className = `msg ${msg.type === "out" ? "msg-out" : "msg-in"}`;
      if (msg.type === "in" && msg.author) {
        const authorEl = document.createElement("span");
        authorEl.className = "msg-author";
        authorEl.textContent = msg.author;
        bubble.appendChild(authorEl);
      }
      const textNode = document.createTextNode(msg.text);
      bubble.appendChild(textNode);
      chatMessages.appendChild(bubble);
    });

    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  if (chatList) {
    chatList.querySelectorAll(".chat-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-chat");
        if (!key) return;
        chatList.querySelectorAll(".chat-item").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const unread = btn.querySelector(".unread");
        if (unread) unread.remove();
        renderChat(key);
      });
    });
  }

  if (demoForm && demoInput) {
    demoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = demoInput.value.trim();
      if (!text) return;

      chats[currentChatKey].messages.push({ type: "out", text });
      demoInput.value = "";
      renderChat(currentChatKey);
    });
  }

  renderChat(currentChatKey);

  // Active nav highlight on scroll
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // Scroll-reveal animations with stagger
  const revealTargets = document.querySelectorAll(
    ".hero-copy, .hero-preview, .section-head, .feature-card, .promo-card, .panel"
  );

  if (revealTargets.length) {
    revealTargets.forEach((el, idx) => {
      el.classList.add("reveal");
      el.style.transitionDelay = `${(idx % 4) * 75}ms`;
    });

    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          });
        },
        { threshold: 0.12 }
      );

      revealTargets.forEach((el) => revealObserver.observe(el));
    } else {
      revealTargets.forEach((el) => el.classList.add("visible"));
    }
  }
})();
