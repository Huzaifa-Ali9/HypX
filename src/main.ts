import './style.css'

const projects = [
  {
    id: 'pulse',
    title: 'Pulse Mobile',
    type: 'Mobile app | iOS and Android concept',
    description: 'A mobile product concept designed around quick daily check-ins, clear progress, and friendly nudges. The sample screens show a complete flow from overview to activity detail.',
    scope: 'Product strategy, mobile UX and UI, app development, analytics',
  },
  {
    id: 'forme',
    title: 'Forme Objects',
    type: 'E-commerce website | Custom storefront',
    description: 'A concept commerce experience for a modern homeware label. The build brings product storytelling, a considered shopping journey, and a flexible content system together in one fast storefront.',
    scope: 'UX and UI design, frontend development, commerce integration',
  },
  {
    id: 'northstar',
    title: 'Northstar Energy',
    type: 'Web app | Data dashboard',
    description: 'A representative product concept for making complex energy data easier to understand. Clear dashboards and responsive interactions help teams explore usage and make informed decisions.',
    scope: 'Product strategy, interface design, web app engineering',
  },
]

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <header class="topbar">
    <a class="brand" href="#home" aria-label="HypX Studio home"><span class="brand-mark">H<span>x</span></span><span>HYPX<span class="brand-sub">SOFTWARE STUDIO</span></span></a>
    <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#services">What we build</a><a href="#about">About</a></nav>
  </header>
  <main id="home">
    <section class="hero-section">
      <div class="hero-copy"><h1>From first<br>idea to <em>launch.</em></h1>
        <p class="intro">We design and build digital products from scratch: apps, platforms, games, and custom software made around your goals.</p>
        <div class="hero-actions"><a class="button button-dark" href="#work">See what we build <span aria-hidden="true">&#8595;</span></a><span class="text-link">Your idea. Our full-stack team.</span></div>
      </div>
      <div class="hero-art product-art" aria-label="Preview of a mobile app and software dashboard"><div class="art-grid"></div><span class="art-label label-top">BUILT AROUND YOUR IDEA</span><span class="art-label label-bottom">DESIGN + ENGINEERING</span><div class="screen-card dashboard-card"><div class="screen-top"><i></i><i></i><i></i><b>PROJECT OVERVIEW</b></div><div class="screen-title">Your next big<br>idea, in motion.</div><div class="chart"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="screen-line"></div><div class="screen-line short"></div></div><div class="screen-card phone-card"><div class="phone-notch"></div><div class="phone-badge">H</div><b>Made for people.</b><span>Built for what is next.</span><div class="phone-cta"></div></div><span class="art-caption">FROM CONCEPT TO PRODUCT</span></div>
      <div class="hero-foot"><span>Plan it. Build it. Make it real.</span><span>Scroll to explore <b aria-hidden="true">&#8595;</b></span></div>
    </section>
    <section class="intro-strip" id="about"><p>One partner from<br><strong>concept to launch.</strong></p><div><span class="section-kicker">YOUR BUILD PARTNER</span><p>HypX works with founders and teams to turn a clear goal into a reliable digital product. We bring product thinking, design, and engineering together so you can move forward with one focused team.</p></div></section>
    <section class="work-section" id="work"><div class="section-heading"><div><span class="section-kicker">PROJECT EXAMPLES</span><h2>Built for real<br>world problems.</h2></div><p>Every project starts with your users,<br>your goals, and the right technology.</p></div>
      <div class="projects">
        <article class="project"><div class="project-visual visual-mobile"><span class="visual-tag">MOBILE APP | CONCEPT</span><span class="visual-word">SMALL STEPS.<br>GOOD DAYS.</span><div class="app-screen app-screen-back"><div class="app-status"></div><span>YOUR WEEK</span><div class="app-rings"><b>72</b><small>on track</small></div><div class="app-bars"><i></i><i></i><i></i><i></i><i></i></div></div><div class="app-screen app-screen-front"><div class="app-status"></div><span>GOOD MORNING</span><strong>Keep your<br>momentum.</strong><div class="app-progress"><i></i></div><small>4 day streak</small><div class="app-nav"><i></i><i></i><i></i></div></div></div><div class="project-meta"><div><h3>Pulse Mobile</h3><p>Mobile app | iOS and Android concept</p></div><button class="project-detail" data-project="pulse">View project details <span aria-hidden="true">&#8599;</span></button></div></article>
        <article class="project"><div class="project-visual visual-one"><div class="sun"></div><span class="visual-word">FORM<br>FOLLOWS<br>FEELING</span><span class="visual-tag">WEBSITE | COMMERCE</span><div class="website-window"><div class="web-browser"><i></i><i></i><i></i><span>forme.studio</span></div><div class="web-hero"><small>OBJECTS FOR LIVING</small><b>Make room<br>for better.</b><button>Explore collection</button></div><div class="web-product"><i></i><i></i><i></i></div></div></div><div class="project-meta"><div><h3>Forme Objects</h3><p>Website | E-commerce concept</p></div><button class="project-detail" data-project="forme">View project details <span aria-hidden="true">&#8599;</span></button></div></article>
        <article class="project project-chat"><div class="project-visual visual-two"><div class="wave wave-a"></div><div class="wave wave-b"></div><div class="wave wave-c"></div><span class="visual-word">A CLEARER<br>PICTURE.</span><span class="visual-tag">SAAS | WEB APP | CHAT</span><div class="saas-panel"><div class="saas-sidebar"><b>N+</b><i></i><i></i><i></i></div><div class="saas-main"><small>ENERGY OVERVIEW</small><b>Usage this month</b><div class="saas-chart"><i></i><i></i><i></i><i></i><i></i><i></i></div><span>12% lower than last month</span></div><div class="chat-widget"><div class="chat-widget-head"><i></i><b>Support chat</b><small>Online</small></div><p>Hi! Need help with your report?</p><p class="chat-reply">Yes, can you explain the trend?</p><div class="chat-input">Write a message... <b>&#8593;</b></div></div></div></div><div class="project-meta"><div><h3>Northstar Energy</h3><p>SaaS dashboard | In-product chat concept</p></div><button class="project-detail" data-project="northstar">View project details <span aria-hidden="true">&#8599;</span></button></div></article>
      </div>
      <p class="concept-note">These concept examples show how we approach product design and engineering. Your project would be shaped around your brief.</p>
    </section>
    <section class="services" id="services"><div><span class="section-kicker">WHAT WE BUILD</span><h2>One team.<br>Many ways to build.</h2><p class="services-note">From a first prototype to a production-ready platform, we shape the team and technology around the job.</p></div><div class="service-list">
      <div><span>01</span><h3>Mobile applications</h3><p>iOS, Android, cross-platform products</p><span aria-hidden="true">&#8599;</span></div>
      <div><span>02</span><h3>Websites and web apps</h3><p>Marketing sites, portals, custom platforms</p><span aria-hidden="true">&#8599;</span></div>
      <div><span>03</span><h3>Games and interactive</h3><p>Playable ideas, prototypes, full releases</p><span aria-hidden="true">&#8599;</span></div>
      <div><span>04</span><h3>SaaS products</h3><p>Product design, cloud software, integrations</p><span aria-hidden="true">&#8599;</span></div>
      <div><span>05</span><h3>Security</h3><p>Security-minded development and reviews</p><span aria-hidden="true">&#8599;</span></div>
      <div><span>06</span><h3>Custom projects</h3><p>Purpose-built software for specific needs</p><span aria-hidden="true">&#8599;</span></div>
    </div></section>
    <section class="contact" id="contact"><span class="section-kicker">A SIMPLE FIRST STEP</span><h2>Tell us what<br>you want to <em>build.</em></h2><p class="contact-copy">Drop us a note. No forms to download, no tools to install.</p><form class="chat-box" id="chat-form"><div class="chat-heading"><span class="chat-online"></span><div><strong>Start a conversation</strong><small>A few lines is plenty.</small></div></div><div class="chat-bubble">Hi! What are you looking to build?</div><label for="chat-name">Your name</label><input id="chat-name" name="name" autocomplete="name" placeholder="Name" required><label for="chat-email">Your email</label><input id="chat-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required><label for="chat-message">A little about your idea</label><textarea id="chat-message" name="message" rows="3" placeholder="I have an idea for..." required></textarea><button class="button button-light" type="submit">Send message <span aria-hidden="true">&#8599;</span></button><p class="chat-hint">Your email app opens with your message ready to send.</p></form><div class="contact-spark" aria-hidden="true">&#10033;</div></section>
  </main>
  <footer><a class="brand footer-brand" href="#home"><span class="brand-mark">H<span>x</span></span><span>HYPX<span class="brand-sub">SOFTWARE STUDIO</span></span></a><span>Thoughtful software. Built around you.</span><a class="back-top" href="#home">BACK TO TOP &#8593;</a><small>2026 HYPX STUDIO</small></footer>
  <dialog class="project-dialog" aria-labelledby="dialog-title"><button class="dialog-close" aria-label="Close project details">&times;</button><span class="section-kicker">PROJECT EXAMPLE</span><h2 id="dialog-title"></h2><p class="dialog-type"></p><p class="dialog-description"></p><div class="dialog-scope"><span class="section-kicker">POTENTIAL SCOPE</span><p></p></div></dialog>
`

const dialog = document.querySelector<HTMLDialogElement>('.project-dialog')!
const closeButton = dialog.querySelector<HTMLButtonElement>('.dialog-close')!

document.querySelectorAll<HTMLButtonElement>('.project-detail').forEach((button) => {
  button.addEventListener('click', () => {
    const project = projects.find((item) => item.id === button.dataset.project)
    if (!project) return
    dialog.querySelector('#dialog-title')!.textContent = project.title
    dialog.querySelector('.dialog-type')!.textContent = project.type
    dialog.querySelector('.dialog-description')!.textContent = project.description
    dialog.querySelector('.dialog-scope p')!.textContent = project.scope
    dialog.showModal()
  })
})

closeButton.addEventListener('click', () => dialog.close())
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close()
})

document.querySelector<HTMLFormElement>('#chat-form')!.addEventListener('submit', (event) => {
  event.preventDefault()
  const form = event.currentTarget as HTMLFormElement
  const data = new FormData(form)
  const subject = encodeURIComponent(`Project enquiry from ${data.get('name')}`)
  const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\nProject details:\n${data.get('message')}`)
  window.location.href = `mailto:hello@hypx.studio?subject=${subject}&body=${body}`
})
